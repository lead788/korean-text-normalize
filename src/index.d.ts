export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface NormalizeKoreanTextInput {
	/** 변환할 원문. 앞뒤 공백을 뺀 길이 1자부터 최대 2,000자. 더 긴 글은 문단 단위로 나눠 보내세요. */
	text: string;
	/** 생략하세요. 보낸다면 `normalize`만 허용하며, 다른 값은 400(`unsupported mode`)입니다. */
	mode?: string;
}
/** 한글 표기 정규화 */
export function normalizeKoreanText(input: NormalizeKoreanTextInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	normalizeKoreanText(input: NormalizeKoreanTextInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof normalizeKoreanText;
export default main;
