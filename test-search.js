const assert = require("assert");
const search = require("./search.js");
const companies = [
  { company_number: "U26441RJ1988PLC100137", name: "Bluepeak Infra India Limited", old_name: "", state: "Rajasthan", status: "Active" },
  { company_number: "U91543WB1991PTC100411", name: "Quillon Agro India Private Limited", old_name: "Everline Foods Pvt Ltd", state: "West Bengal", status: "Active" },
  { company_number: "U55555MH2020PTC999999", name: "Bluepeak Infrastructure India Limited", old_name: "", state: "Maharashtra", status: "Strike Off" }
];

assert(search.search(companies, "bluepeak infra")[0].name === "Bluepeak Infra India Limited");
assert(search.search(companies, "blupeek infra")[0].name === "Bluepeak Infra India Limited");
assert(search.search(companies, "Everline Foods")[0].company_number === "U91543WB1991PTC100411");
assert(search.search(companies, "U26441RJ1988PLC100137")[0].name === "Bluepeak Infra India Limited");
assert(search.search(companies, "bluepeak", { state: "Maharashtra" })[0].state === "Maharashtra");
assert(search.search(companies, "bluepeak", { status: "Active" })[0].status === "Active");
assert(search.search(companies, "zzzzzzzz").length === 0);
console.log("Search tests passed");
