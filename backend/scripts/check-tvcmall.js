require("dotenv").config();

const {
  BASE,
  getToken,
  searchProducts,
  getProductDetailNewVersion,
  getProductDetail,
  getOrderInformation,
} = require("../services/tvcmall");

async function run() {
  const result = {
    base: BASE,
    checks: {},
  };

  try {
    const token = await getToken();
    result.checks.authorization = {
      ok: Boolean(token),
      message: token ? "Authorization token fetched" : "Missing token",
    };
  } catch (err) {
    result.checks.authorization = { ok: false, message: err.message };
    console.error(JSON.stringify(result, null, 2));
    process.exit(1);
  }

  let firstItemNo = null;
  try {
    const search = await searchProducts({ pageSize: 10, status: 1 });
    const list = search?.ProductItemNoList || [];
    firstItemNo = list[0]?.ItemNo || list[0]?.itemNo || null;
    result.checks.productSearch = {
      ok: Array.isArray(list),
      count: list.length,
      firstItemNo,
      message: "Product search endpoint reachable",
    };
  } catch (err) {
    result.checks.productSearch = { ok: false, message: err.message };
  }

  if (firstItemNo) {
    try {
      const detailNew = await getProductDetailNewVersion(firstItemNo);
      result.checks.productDetailNew = {
        ok: Boolean(detailNew),
        message: "Detail_NewVersion endpoint reachable",
      };
    } catch (err) {
      result.checks.productDetailNew = { ok: false, message: err.message };
    }

    try {
      const detailOld = await getProductDetail(firstItemNo);
      result.checks.productDetail = {
        ok: Boolean(detailOld),
        message: "Detail endpoint reachable",
      };
    } catch (err) {
      result.checks.productDetail = { ok: false, message: err.message };
    }
  } else {
    result.checks.productDetailNew = {
      ok: false,
      message: "Skipped because no itemNo returned by product search",
    };
    result.checks.productDetail = {
      ok: false,
      message: "Skipped because no itemNo returned by product search",
    };
  }

  try {
    const orderInfo = await getOrderInformation("TEST_ORDER_ID");
    const looksReachable = orderInfo && Object.prototype.hasOwnProperty.call(orderInfo, "Success");
    result.checks.orderInfo = {
      ok: Boolean(looksReachable),
      message: looksReachable
        ? "Order info endpoint reachable (response received)"
        : "Order info returned an unexpected payload",
      sampleResponseMessage: orderInfo?.Message || null,
    };
  } catch (err) {
    result.checks.orderInfo = { ok: false, message: err.message };
  }

  console.log(JSON.stringify(result, null, 2));

  const allOk = Object.values(result.checks).every((x) => x.ok);
  process.exit(allOk ? 0 : 1);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
