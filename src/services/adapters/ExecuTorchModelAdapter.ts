// react-native-executorch 1.0 only loads exports that carry their model schema, which the
// v0.9.0 file lacks. The v1.0.0 export gives the same vectors, so stored embeddings stay valid;
// the new file name makes existing installs download it once.
// Contributed by: @msluszniak (https://github.com/msluszniak)
const MINILM_BASE_URL = 'https://huggingface.co/software-mansion/all-MiniLM-L6-v2-ExecuTorch/resolve/v1.0.0';

export const minilmRemote = {
  modelUrl: `${MINILM_BASE_URL}/xnnpack/all_minilm_l6_v2_xnnpack_fp32.pte`,
  tokenizerUrl: `${MINILM_BASE_URL}/tokenizer.json`,
  modelFile: 'all_minilm_l6_v2_xnnpack_fp32_v1.pte',
  tokenizerFile: 'tokenizer.json',
  legacyModelFile: 'all_minilm_l6_v2_xnnpack_fp32.pte',
};
