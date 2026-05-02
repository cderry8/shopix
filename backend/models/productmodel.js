const mongoose = require('mongoose');

const VariantSchema = new mongoose.Schema({
  sku:         String,
  variant:     String,
  attributes:  { type: Map, of: String },
  image:       String,
  stockStatus: Number,
  isDefault:   Boolean,
  tvcmallUrl:  String,
}, { _id: false });

const PriceTierSchema = new mongoose.Schema({
  minimumQuantity: Number,
  unitPrice:       Number,
  invalid:         Boolean,
  currentInterval: Boolean,
}, { _id: false });

const ImageSchema = new mongoose.Schema({
  url: String,
}, { _id: false });

const ContactorSchema = new mongoose.Schema({
  name:     String,
  email:    String,
  tel:      String,
  skype:    String,
  weChat:   String,
  whatsApp: String,
  photo:    String,
}, { _id: false });

const SEOSchema = new mongoose.Schema({
  seoTitle:       String,
  seoDescription: String,
  languageCode:   String,
  updatedDate:    Date,
}, { _id: false });

const ProductSchema = new mongoose.Schema({

  tvcItemNo: {
    type:     String,
    required: true,
    unique:   true,
    index:    true,
  },
  sku:         { type: String, index: true },

  title:       String,
  description: String,
  category:    String,
    brand: {
    name: String,
  },

  price:           Number,
  discountedPrice: Number,
  /** Shown crossed out when higher than sale price (your “was” price / MSRP-style) */
  compareAtPrice: Number,
  /** Your supplier unit cost — never sent to the storefront API */
  supplierCost: { type: Number, select: false },
  /** Short promo label on cards, e.g. “Sale” or “Volume deal” */
  promoBadge: String,
      priceTiers:      [PriceTierSchema],

  stock:                { type: Number, default: 0 },
  stockStatus:          Number,
  minimumOrderQuantity: Number,
  leadTime:             String,
  warehouse:            [String],

  status: {
    type:    String,
    enum:    ["draft", "active", "inactive", "archived"],
    default: "draft",
  },

  mainImage:     String,
  images:        [ImageSchema],
  specialImages: [ImageSchema],

  variants: [VariantSchema],

  dimensions: {
    length: String,
    width:  String,
    height: String,
  },
  packageDimensions: {
    length:   String,
    width:    String,
    height:   String,
    quantity: String,
  },

  grossWeight:        String,
  volumeWeight:       String,
  logisticsTags:      String,
  customsCode:        String,
  allowSaleCountries: [String],

  packageList:        [String],
  applicables:        [{ displayName: String, _id: false }],
  isFreeSample:       Boolean,
  hasRetailPackaging: Boolean,
  certificate:        String,
  tvcmallUrl:         String,
  rating:             Number,
  reviews:            Number,
  coupons:            Array,

  promotion: mongoose.Schema.Types.Mixed,
  groupBuy:  mongoose.Schema.Types.Mixed,
  preSales:  mongoose.Schema.Types.Mixed,

  hierarchyInfo: mongoose.Schema.Types.Mixed,

}, { timestamps: true });

module.exports = mongoose.model("Product", ProductSchema);