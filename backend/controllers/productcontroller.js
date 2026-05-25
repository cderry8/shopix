const Product = require("../models/productmodel.js");
const { getProductDetailNewVersion, getProductDetail } = require("../services/tvcmall");

const createProduct = async (req, res) => {
  try {
    const {
      // identifiers
      tvcItemNo,
      sku,

      // core
      title,
      description,
      category,
      catalogCode,
      brand,

      // pricing
      price,
      discountedPrice,
      compareAtPrice,
      supplierCost,
      promoBadge,
      discountRate,
      currencyCode,
      priceTiers,

      // inventory
      stock,
      stockStatus,
      minimumOrderQuantity,
      leadTime,
      warehouse,

      // status
      status,

      // media
      mainImage,
      images,
      specialImages,

      // variants
      variants,

      // dimensions
      dimensions,
      packageDimensions,

      // shipping
      grossWeight,
      volumeWeight,
      logisticsTags,
      customsCode,
      allowSaleCountries,

      // specs
      specifications,

      // package & compatibility
      packageList,
      applicables,

      // flags
      isFreeSample,
      hasRetailPackaging,
      certificate,
      tvcmallUrl,

      // engagement
      rating,
      reviews,
      questions,
      views,

      // dates
      publishDate,
      modifiedOn,

      // promotions
      promotion,
      groupBuy,
      preSales,
      coupons,

      // hierarchy
      hierarchyInfo,

      // supplier & seo
      contactor,
      seo,

    } = req.body;

    if (!tvcItemNo) {
      return res.status(400).json({
        success: false,
        message: "TVC Item No. is required",
      });
    }

    const existingProduct = await Product.findOne({ tvcItemNo });
    if (existingProduct) {
      return res.status(409).json({
        success: false,
        message: "Product already exists",
      });
    }

    const product = new Product({
      tvcItemNo,
      sku,
      title,
      description,
      category,
      catalogCode,
      brand,
      price,
      discountedPrice,
      compareAtPrice,
      supplierCost,
      promoBadge,
      discountRate,
      currencyCode,
      priceTiers,
      stock,
      stockStatus,
      minimumOrderQuantity,
      leadTime,
      warehouse,
      status,
      mainImage,
      images,
      specialImages,
      variants,
      dimensions,
      packageDimensions,
      grossWeight,
      volumeWeight,
      logisticsTags,
      customsCode,
      allowSaleCountries,
      specifications,
      packageList,
      applicables,
      isFreeSample,
      hasRetailPackaging,
      certificate,
      tvcmallUrl,
      rating,
      reviews,
      questions,
      views,
      publishDate,
      modifiedOn,
      promotion,
      groupBuy,
      preSales,
      coupons,
      hierarchyInfo,
      contactor,
      seo,
    });

    await product.save();

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });

  } catch (error) {
    console.error("Create product error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while creating product",
      error: error.message,
    });
  }
};

/** Storefront: active products only */
const getStoreProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "active" }).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      message: "Fetched products successfully",
      data: products,
    });
  } catch (error) {
    console.error("Fetch products error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching products",
      error: error.message,
    });
  }
};

/** Admin: all statuses */
const getAllProductsAdmin = async (req, res) => {
  try {
    const products = await Product.find({}).select("+supplierCost").sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      message: "Fetched products successfully",
      data: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching products",
      error: error.message,
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const mongoose = require("mongoose");
    const isAdmin = req.user?.role === "admin";
    const costSelect = isAdmin ? "+supplierCost" : "";
    let product = null;
    if (mongoose.Types.ObjectId.isValid(id) && String(new mongoose.Types.ObjectId(id)) === id) {
      product = await Product.findById(id).select(costSelect);
    }
    if (!product) {
      product = await Product.findOne({ tvcItemNo: id }).select(costSelect);
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (!isAdmin && product.status !== "active") {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: product,
    });
  } catch (error) {
    console.error("Get product by ID error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching product",
      error: error.message,
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const mongoose = require("mongoose");
    let product = null;
    if (mongoose.Types.ObjectId.isValid(id) && String(new mongoose.Types.ObjectId(id)) === id) {
      product = await Product.findById(id).select("+supplierCost");
    }
    if (!product) {
      product = await Product.findOne({ tvcItemNo: id }).select("+supplierCost");
    }
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const allowed = [
      "title",
      "description",
      "category",
      "brand",
      "price",
      "discountedPrice",
      "compareAtPrice",
      "supplierCost",
      "promoBadge",
      "priceTiers",
      "stock",
      "stockStatus",
      "minimumOrderQuantity",
      "leadTime",
      "warehouse",
      "status",
      "mainImage",
      "images",
      "specialImages",
      "variants",
      "dimensions",
      "packageDimensions",
      "grossWeight",
      "volumeWeight",
      "logisticsTags",
      "customsCode",
      "allowSaleCountries",
      "packageList",
      "applicables",
      "isFreeSample",
      "hasRetailPackaging",
      "certificate",
      "tvcmallUrl",
      "rating",
      "reviews",
      "coupons",
      "promotion",
      "groupBuy",
      "preSales",
      "hierarchyInfo",
      "sku",
    ];

    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        product[key] = req.body[key];
      }
    }

    await product.save();
    return res.json({ success: true, message: "Product updated", data: product });
  } catch (error) {
    console.error("updateProduct:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const mongoose = require("mongoose");
    let product = null;
    if (mongoose.Types.ObjectId.isValid(id) && String(new mongoose.Types.ObjectId(id)) === id) {
      product = await Product.findByIdAndDelete(id);
    }
    if (!product) {
      product = await Product.findOneAndDelete({ tvcItemNo: id });
    }
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    return res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const lookupTvcmallProduct = async (req, res) => {
  try {
    const itemNo = String(req.query.itemNo || "").trim();

    if (!itemNo) {
      return res.status(400).json({
        success: false,
        message: "itemNo is required",
      });
    }

    const [detail, legacyDetail] = await Promise.all([
      getProductDetailNewVersion(itemNo),
      getProductDetail(itemNo),
    ]);

    return res.json({
      success: true,
      detail,
      priceList: legacyDetail?.Detail?.PriceList || [],
    });
  } catch (error) {
    console.error("lookupTvcmallProduct:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch TVCMall product",
    });
  }
};

module.exports = {
  createProduct,
  getStoreProducts,
  getAllProductsAdmin,
  getProductById,
  updateProduct,
  deleteProduct,
  lookupTvcmallProduct,
};
