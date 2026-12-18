const {describe, it} = require("node:test");
const assert = require("node:assert").strict;
const rdotjson = require("../rdotjson");
const TITLE = __filename.replace(/^.*\//, "") + ":";

describe(TITLE, function() {
  const xml = '<resources>\n' +
    '<string name="zeta">Z</string>\n' +
    '<string-array name="list"><item>L</item></string-array>\n' +
    '<!-- head -->\n' +
    '<string name="alpha">A</string>\n' +
    '</resources>\n';

  it("{}", {timeout: 1000}, () => new Promise((resolve, reject) => {
    const done = (err) => (err ? reject(err) : resolve());
    const options = {};
    rdotjson(xml, options, function(err, R) {
      assert.ok(!err, err);
      const csv = rdotjson.format("csv")(R, options);
      assert.equal(csv, "string,zeta,Z\r\nstring,alpha,A\r\narray,list,L\r\n");
      done();
    });
  }));

  it("{comment: 'pre'}", {timeout: 1000}, () => new Promise((resolve, reject) => {
    const done = (err) => (err ? reject(err) : resolve());
    const options = {comment: "pre"};
    rdotjson(xml, options, function(err, R) {
      assert.ok(!err, err);
      const csv = rdotjson.format("csv")(R, options);
      assert.equal(csv, "array,list,L\r\nstring,alpha,A,head\r\nstring,zeta,Z\r\n");
      done();
    });
  }));

  it("{sort: true}", {timeout: 1000}, () => new Promise((resolve, reject) => {
    const done = (err) => (err ? reject(err) : resolve());
    const options = {sort: true};
    rdotjson(xml, options, function(err, R) {
      assert.ok(!err, err);
      const csv = rdotjson.format("csv")(R, options);
      assert.equal(csv, "array,list,L\r\nstring,alpha,A\r\nstring,zeta,Z\r\n");
      done();
    });
  }));

  it("{comment: 'pre', sort: false}", {timeout: 1000}, () => new Promise((resolve, reject) => {
    const done = (err) => (err ? reject(err) : resolve());
    const options = {comment: "pre", sort: false};
    rdotjson(xml, options, function(err, R) {
      assert.ok(!err, err);
      const csv = rdotjson.format("csv")(R, options);
      assert.equal(csv, "string,zeta,Z\r\nstring,alpha,A,head\r\narray,list,L\r\n");
      done();
    });
  }));
});
