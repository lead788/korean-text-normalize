'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	normalizeKoreanText: { path: "/rest/llm/text_pronunciation", method: "POST" },
};

/** 한글 표기 정규화 */
function normalizeKoreanText(input, options) {
	return request(OPS.normalizeKoreanText, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		normalizeKoreanText: bind(normalizeKoreanText),
	};
}

module.exports = normalizeKoreanText;
module.exports.default = normalizeKoreanText;
Object.assign(module.exports, { normalizeKoreanText, createClient, ApickError });
