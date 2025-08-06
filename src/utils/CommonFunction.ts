export const formatPointLoyalty = (n, c, d, t) => {
  if (n === null || n === "") {
    return;
  }
  // n = n.replace(/[^\w\s]/gi, '');
  var c = isNaN((c = Math.abs(c))) ? 2 : c;

  var d = d === undefined ? "." : d;

  var t = t === undefined ? "," : t;

  const s = n < 0 ? "-" : "";

  let i = String(parseInt((n = Math.abs(Number(n) || 0).toFixed(c))));

  const j = i.length > 3 ? i.length % 3 : 0;
  let result =
    s +
    (j ? i.substr(0, j) + t : "") +
    i.substr(j).replace(/(\d{3})(?=\d)/g, `$1${t}`) +
    (c
      ? d +
        Math.abs(n - i)
          .toFixed(c)
          .slice(2)
      : "");
  if (result && result.search(".00") !== -1) {
    result = result.replace(".00", "");
  }
  return result;
};
