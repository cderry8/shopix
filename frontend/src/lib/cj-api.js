const CJ_BASE = "https://developers.cjdropshipping.com/api2.0/v1";

let tokenCache = {
  accessToken: null,
  expiresAt: null,
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* -------------------------
   FETCH WITH RETRY
------------------------- */

async function fetchWithRetry(url, options = {}, retries = 3, timeout = 10000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
      const res = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      clearTimeout(id);
      return res;
    } catch (error) {
      clearTimeout(id);

      const isNetworkError =
        error.name === "AbortError" ||
        error.message?.toLowerCase().includes("fetch");

      if (!isNetworkError || attempt === retries) {
        throw error;
      }

      console.warn(`Network error. Retry ${attempt}/${retries}`);
      await sleep(2000 * attempt);
    }
  }
}

/* -------------------------
   GET CJ TOKEN
------------------------- */

export async function getCJAccessToken() {
  const now = Date.now();

  if (
    tokenCache.accessToken &&
    tokenCache.expiresAt &&
    now < tokenCache.expiresAt
  ) {
    console.log("Using cached CJ access token");
    return tokenCache.accessToken;
  }

  const email = "derrickcyubahiroo@gmail.com";
  const apiKey = "CJ5211939@api@a324c2e269344359a36ebcc6f6853599";

  if (!email || !apiKey) {
    throw new Error("CJ credentials missing");
  }

  console.log("Requesting new CJ token...");

  try {
    const response = await fetchWithRetry(
      `${CJ_BASE}/authentication/getAccessToken`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, apiKey }),
      }
    );

    if (response.status === 429) {
      console.warn("CJ rate limit hit. Waiting 5 minutes...");
      await sleep(300000);
      return getCJAccessToken();
    }

    if (!response.ok) {
      const text = await response.text();
      console.error("CJ auth error:", text);
      throw new Error(`Failed to get token: ${response.status}`);
    }

    const data = await response.json();

    if (!data.result || !data.data?.accessToken) {
      throw new Error("Invalid CJ auth response");
    }

    const accessToken = data.data.accessToken;
    const expiresIn = data.data.expiresIn || 3600;

    tokenCache = {
      accessToken,
      expiresAt: now + expiresIn * 1000,
    };

    console.log("CJ token cached");

    return accessToken;
  } catch (error) {
    console.error("Token error:", error);
    throw error;
  }
}

/* -------------------------
   SEARCH PRODUCTS
------------------------- */

export async function searchCJProducts(query, options = {}) {
  if (!query?.trim()) {
    return { success: false, message: "Query required", products: [] };
  }

  try {
    const accessToken = await getCJAccessToken();

    const params = new URLSearchParams({
      keyWord: query.trim(),
      page: String(options.pageNum || 1),
      size: String(options.pageSize || 10),
    });

    console.log("Searching CJ:", query);

    const response = await fetchWithRetry(
      `${CJ_BASE}/product/listV2?${params}`,
      {
        method: "GET",
        headers: {
          "CJ-Access-Token": accessToken,
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("CJ search error:", response.status, errorText);
      throw new Error(`Search failed: ${response.status}`);
    }

    const data = await response.json();

    // Extract product IDs and fetch detailed information
    const content = data.data?.content || [];
    const productList = content[0]?.productList || [];
    
    if (productList.length === 0) {
      return {
        success: true,
        products: [],
        total: 0,
        page: 1,
        query,
      };
    }

    // Option to skip detailed fetching for faster searches
    if (options.skipDetails) {
      console.log('Skipping detailed product fetching as requested');
      const basicProducts = productList.map((product) => ({
        id: product.id,
        title: product.nameEn,
        sku: product.sku,
        price: product.sellPrice,
        images: product.bigImage ? [product.bigImage] : [],
        description: '',
        category: '',
        weight: '',
        variants: [],
        supplier: '',
        inventory: product.warehouseInventoryNum || 0,
        searchData: product,
      }));

      return {
        success: true,
        products: basicProducts,
        total: data.data?.totalRecords || 0,
        page: data.data?.page || 1,
        query,
      };
    }

    console.log(`Found ${productList.length} products, fetching detailed information...`);

    // Fetch detailed product information sequentially to avoid rate limits
    const productIds = productList.map(p => p.id);
    const detailResults = [];
    
    for (let i = 0; i < productIds.length; i++) {
      const pid = productIds[i];
      
      try {
        console.log(`Fetching details for product ${i + 1}/${productIds.length}: ${pid}`);
        const details = await getCJProductDetails(pid);
        detailResults.push(details);
        
        // Add delay between requests to avoid rate limiting
        if (i < productIds.length - 1) {
          console.log('Waiting 2 seconds before next request...');
          await sleep(2000);
        }
        
      } catch (error) {
        console.error(`Failed to fetch details for product ${pid}:`, error);
        detailResults.push(null); // Continue with other products even if one fails
      }
    }
    
    // Merge search results with detailed information
    const enrichedProducts = productList.map((product, index) => {
      const details = detailResults[index];
      
      if (!details) {
        // Return basic product info if details fetch failed
        return {
          id: product.pid || product.id,
          title: extractEnglishTitle(product.nameEn || product.productName || 'Unknown Product'),
          sku: product.sku || product.productSku || 'N/A',
          price: product.sellPrice || 'N/A',
          images: extractImages(null, product),
          description: '',
          category: 'N/A',
          weight: 'N/A',
          variants: [],
          supplier: 'N/A',
          inventory: product.warehouseInventoryNum || 0,
          // Keep original data for reference
          searchData: product,
        };
      }

      return {
        id: details.pid || details.id || product.id,
        title: extractEnglishTitle(details.productName || details.productNameEn || product.nameEn || 'Unknown Product'),
        sku: details.productSku || details.sku || product.sku || 'N/A',
        price: details.sellPrice || product.sellPrice || 'N/A',
        images: extractImages(details, product),
        description: cleanHtmlDescription(details.description || ''),
        category: details.categoryName || 'N/A',
        weight: details.productWeight || details.packingWeight || 'N/A',
        variants: details.variants || [],
        supplier: details.supplierName || 'N/A',
        inventory: details.listedNum || product.warehouseInventoryNum || 0,
        // Additional useful fields
        rating: 'N/A', // CJ API doesn't provide rating
        reviewsCount: 'N/A', // CJ API doesn't provide reviews
        compareAtPrice: details.suggestSellPrice || 'N/A',
        badges: [], // CJ API doesn't provide badges
        // Keep original data for reference
        searchData: product,
        detailsData: details,
      };
    });

    console.log(`Successfully enriched ${enrichedProducts.length} products with detailed information`);

    // Log detailed information for the first product
    if (enrichedProducts.length > 0) {
      const firstProduct = enrichedProducts[0];
      console.log('\n========== FIRST PRODUCT DETAILS ==========');
      
      // Helper function for aligned logging
      const logField = (label, value, maxLength = 25) => {
        const paddedLabel = (label + ':').padEnd(maxLength);
        const displayValue = value && typeof value === 'object' ? JSON.stringify(value, null, 2) : value || 'N/A';
        console.log(`${paddedLabel} ${displayValue}`);
      };
      
      logField('Product ID', firstProduct.id);
      logField('Title', firstProduct.title);
      logField('SKU', firstProduct.sku);
      logField('Price', firstProduct.price);
      logField('Category', firstProduct.category);
      logField('Weight', firstProduct.weight);
      logField('Supplier', firstProduct.supplier);
      logField('Inventory', firstProduct.inventory);
      logField('Rating', firstProduct.rating);
      logField('Reviews Count', firstProduct.reviewsCount);
      logField('Images Count', firstProduct.images?.length || 0);
      
      if (firstProduct.images && firstProduct.images.length > 0) {
        console.log('Images:');
        firstProduct.images.forEach((img, i) => {
          console.log(`  ${i + 1}. ${img}`);
        });
      }
      
      if (firstProduct.variants && firstProduct.variants.length > 0) {
        console.log('Variants:');
        firstProduct.variants.forEach((variant, i) => {
          console.log(`  ${i + 1}. ${JSON.stringify(variant)}`);
        });
      }
      
      // Show description (truncated if too long)
      const description = firstProduct.description || '';
      const truncatedDesc = description.length > 200 ? description.substring(0, 200) + '...' : description;
      logField('Description', truncatedDesc);
      
      console.log('=============================================\n');
    }

    return {
      success: true,
      products: enrichedProducts,
      total: data.data?.totalRecords || 0,
      page: data.data?.page || 1,
      query,
    };
  } catch (error) {
    console.error("CJ search error:", error);

    if (error.name === "AbortError") {
      return {
        success: false,
        message: "Request timeout (check internet)",
        products: [],
        total: 0,
      };
    }

    if (error.message?.includes("fetch")) {
      return {
        success: false,
        message: "Network error contacting CJ API",
        products: [],
        total: 0,
      };
    }

    return {
      success: false,
      message: error.message,
      products: [],
      total: 0,
    };
  }
}

// Helper function to extract English title from mixed language text
function extractEnglishTitle(title) {
  if (!title) return '';
  
  // Remove duplicate consecutive words (like "LED LED")
  let cleanTitle = title.replace(/\b(\w+)\s+\1\b/gi, '$1');
  
  // Try to extract English words, numbers, and common symbols
  const englishParts = cleanTitle.match(/[a-zA-Z0-9\s\-_./]+/g);
  if (englishParts && englishParts.length > 0) {
    const english = englishParts.join(' ').trim();
    // If we got meaningful English text, return it
    if (english.length > 3 && /[a-zA-Z]/.test(english)) {
      // Remove any remaining duplicates
      const finalTitle = english.replace(/\b(\w+)\s+\1\b/gi, '$1').trim();
      return finalTitle;
    }
  }
  
  // Fallback: try to find common English product keywords
  const keywords = ['LED', 'Light', 'String', 'Battery', 'Rose', 'Flower', 'Fairy', 'Christmas', 'Decorative', 'Lamp', 'Bulb', 'Strip'];
  for (const keyword of keywords) {
    if (cleanTitle.toLowerCase().includes(keyword.toLowerCase())) {
      // Extract surrounding context
      const index = cleanTitle.toLowerCase().indexOf(keyword.toLowerCase());
      const start = Math.max(0, index - 10);
      const end = Math.min(cleanTitle.length, index + keyword.length + 30);
      let context = cleanTitle.substring(start, end);
      // Clean up the context and remove duplicates
      context = context.replace(/\b(\w+)\s+\1\b/gi, '$1');
      return context.replace(/[^a-zA-Z0-9\s\-_./]/g, ' ').trim();
    }
  }
  
  // Last resort: return first 50 characters cleaned and deduplicated
  let fallback = cleanTitle.replace(/[^a-zA-Z0-9\s\-_./]/g, ' ').trim();
  fallback = fallback.replace(/\b(\w+)\s+\1\b/gi, '$1');
  return fallback.substring(0, 50);
}

// Helper function to clean HTML from description
function cleanHtmlDescription(description) {
  if (!description) return '';
  
  // Remove HTML tags
  let clean = description.replace(/<[^>]*>/g, '');
  
  // Remove HTML entities
  clean = clean.replace(/&nbsp;/g, ' ')
               .replace(/&amp;/g, '&')
               .replace(/&lt;/g, '<')
               .replace(/&gt;/g, '>')
               .replace(/&quot;/g, '"')
               .replace(/&#39;/g, "'")
               .replace(/&\d+;/g, ''); // Remove numeric entities
  
  // Clean up multiple spaces, newlines, and special characters
  clean = clean.replace(/\s+/g, ' ').replace(/[^\w\s\-.,!?]/g, ' ').trim();
  
  return clean;
}

// Helper function to extract images from CJ product data
function extractImages(details, product) {
  const images = [];
  
  // Try multiple image sources from detailed product data
  if (details) {
    // 1. Add main image first
    if (details.bigImage && typeof details.bigImage === 'string') {
      images.push(details.bigImage);
    }
    
    // 2. Extract variant images (this is where multiple images are!)
    if (details.variants && Array.isArray(details.variants)) {
      details.variants.forEach(variant => {
        if (variant.variantImage && typeof variant.variantImage === 'string') {
          // Add variant image if it's not already in the list
          if (!images.includes(variant.variantImage)) {
            images.push(variant.variantImage);
          }
        }
      });
    }
    
    // 3. Check other image fields
    const imageFields = ['productImage', 'mainImage'];
    imageFields.forEach(field => {
      if (details[field] && typeof details[field] === 'string' && !images.includes(details[field])) {
        images.push(details[field]);
      }
    });
    
    // 4. Check array fields
    const arrayFields = ['productImageList', 'imageList', 'images'];
    arrayFields.forEach(field => {
      if (details[field] && Array.isArray(details[field])) {
        details[field].forEach(img => {
          const url = img.url || img.src || img;
          if (url && typeof url === 'string' && !images.includes(url)) {
            images.push(url);
          }
        });
      }
    });
  }
  
  // Fallback to basic product data images
  if (images.length === 0 && product) {
    if (product.bigImage && typeof product.bigImage === 'string') {
      images.push(product.bigImage);
    }
    if (product.mainImage && typeof product.mainImage === 'string' && !images.includes(product.mainImage)) {
      images.push(product.mainImage);
    }
  }
  
  // Log what we found for debugging
  console.log(`Extracted ${images.length} images for product:`, images.slice(0, 3));
  
  return images;
}

export async function getCJProductDetails(pid) {
  if (!pid) {
    throw new Error('Product ID is required');
  }

  try {
    const accessToken = await getCJAccessToken();
    
    console.log(`Fetching details for CJ product: ${pid}`);

    const response = await fetchWithRetry(
      `${CJ_BASE}/product/query?pid=${encodeURIComponent(pid)}`,
      {
        method: 'GET',
        headers: {
          'CJ-Access-Token': accessToken,
        },
      },
      3, // retries
      15000 // timeout (longer for product details)
    );

    if (response.status === 429) {
      console.warn(`Rate limit hit for product ${pid}, waiting and retrying...`);
      // Wait 10 seconds and retry once
      await sleep(10000);
      
      const retryResponse = await fetchWithRetry(
        `${CJ_BASE}/product/query?pid=${encodeURIComponent(pid)}`,
        {
          method: 'GET',
          headers: {
            'CJ-Access-Token': accessToken,
          },
        },
        2, // fewer retries on second attempt
        15000
      );
      
      if (!retryResponse.ok) {
        const errorText = await retryResponse.text();
        console.error('CJ product details retry failed:', retryResponse.status, errorText);
        throw new Error(`Failed to get product details after retry: ${retryResponse.status}`);
      }
      
      const data = await retryResponse.json();
      console.log(`Successfully fetched details for product ${pid} on retry`);
      return data.data;
    }

    if (!response.ok) {
      const errorText = await response.text();
      console.error('CJ product details error:', response.status, errorText);
      throw new Error(`Failed to get product details: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.result || !data.data) {
      console.error('Invalid CJ product details response:', data);
      throw new Error('Invalid product details response from CJ API');
    }

    // Log raw data structure for debugging (only for first few products)
    if (pid.includes('3FB513C3-6652-455F-9D48-43F1CE168F6B') || 
        pid.includes('1378958533797744640') || 
        pid.includes('1395952474598281216')) {
      console.log(`\n========== RAW CJ DATA FOR ${pid} ==========`);
      console.log('Available fields:', Object.keys(data.data));
      
      // Check image-related fields
      const imageFields = ['productImageList', 'imageList', 'bigImage', 'mainImage', 'images'];
      imageFields.forEach(field => {
        if (data.data[field]) {
          console.log(`${field}:`, Array.isArray(data.data[field]) ? 
            `${data.data[field].length} items` : data.data[field]);
          if (Array.isArray(data.data[field]) && data.data[field].length > 0) {
            console.log(`  First item:`, data.data[field][0]);
          }
        } else {
          console.log(`${field}: Not found`);
        }
      });
      
      // Check other important fields
      const otherFields = ['productName', 'nameEn', 'categoryName', 'weight', 'supplierName', 'rating', 'reviewCount'];
      otherFields.forEach(field => {
        if (data.data[field] !== undefined) {
          console.log(`${field}:`, data.data[field]);
        } else {
          console.log(`${field}: Not found`);
        }
      });
      
      console.log('=============================================\n');
    }

    console.log(`Successfully fetched details for product: ${pid}`);
    return data.data;
    
  } catch (error) {
    console.error(`Error fetching CJ product details for ${pid}:`, error);
    throw error;
  }
}
