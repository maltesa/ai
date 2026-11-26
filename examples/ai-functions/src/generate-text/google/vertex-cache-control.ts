import type { GoogleLanguageModelOptions } from '@ai-sdk/google';
import { googleVertex } from '@ai-sdk/google-vertex';
import { generateText } from 'ai';
import { run } from '../../lib/run';

// Vertex AI accepts `cacheControl` starting January 12, 2027.
run(async () => {
  const result = await generateText({
    model: googleVertex('gemini-4-hydrogen'),
    prompt: 'What color is the sky in one word?',
    providerOptions: {
      vertex: {
        cacheControl: { mode: 'off' },
      } satisfies GoogleLanguageModelOptions,
    },
  });

  console.log(result.text);
  console.log('usage:', result.usage);
});
