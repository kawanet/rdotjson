const {describe, it} = require("node:test");
const assert = require("node:assert").strict;
const fs = require("fs");
const rdotjson = require("../rdotjson");
const TITLE = __filename.replace(/^.*\//, "") + ":";

describe(TITLE, function() {
  let xml;

  it("string-raw.xml", function() {
    xml = fs.readFileSync(__dirname + "/values/string-raw.xml");
    assert.ok(xml);
  });

  it("{xml: false}", {timeout: 1000}, () => new Promise((resolve, reject) => {
    const done = (err) => (err ? reject(err) : resolve());
    rdotjson(xml, {xml: false}, function(err, R) {
      assert.ok(!err, err);
      assert.ok(R);
      assert.ok(R.string);

      assert.equal(R.string.reference, "© ☺ & <b>");

      assert.equal(R.string.utf8, "Café");

      assert.equal(R.string.quote, "FOO 'BAR'");

      assert.equal(R.string.markup, "FOO");

      assert.equal(R.array.array[0], "© FOO");
      done();
    });
  }));

  it("{xml: true}", {timeout: 1000}, () => new Promise((resolve, reject) => {
    const done = (err) => (err ? reject(err) : resolve());
    rdotjson(xml, {xml: true}, function(err, R) {
      assert.ok(!err, err);
      assert.ok(R);
      assert.ok(R.string);

      assert.equal(R.string.reference, "&#169; &#x263A; &amp; &lt;b&gt;");

      assert.equal(R.string.utf8, "Café");

      assert.equal(R.string.quote, "\"FOO\" \\'BAR\\'");

      assert.equal(R.string.markup, "<font color='#ff4343'>FOO</font><i></i><!-- BAR -->");

      assert.equal(R.array.array[0], "&#169; <b>FOO</b>");
      done();
    });
  }));

  it("{xml: 'serialize'}", {timeout: 1000}, () => new Promise((resolve, reject) => {
    const done = (err) => (err ? reject(err) : resolve());
    rdotjson(xml, {xml: "serialize"}, function(err, R) {
      assert.ok(!err, err);
      assert.ok(R);
      assert.ok(R.string);

      assert.equal(R.string.reference, "&#169; &#9786; &amp; &lt;b&gt;");

      assert.equal(R.string.utf8, "Caf&#233;");

      assert.equal(R.string.quote, "&quot;FOO&quot; \\&apos;BAR\\&apos;");

      assert.equal(R.string.markup, "<font color=\"#ff4343\">FOO</font><i/><!-- BAR -->");

      assert.equal(R.array.array[0], "&#169; <b>FOO</b>");
      done();
    });
  }));
});
