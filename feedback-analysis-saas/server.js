const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const Anthropic = require('@anthropic-ai/sdk');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.post('/analyze', async (req, res) => {
  try {
    const feedback = req.body.feedback;

    if (!feedback) {
      return res.status(400).json({ error: 'Feedback text is required' });
    }

    const systemPrompt = `Sen deneyimli bir ürün yöneticisisin.
Kullanıcı geri bildirimlerini analiz eder ve net ürün içgörüleri çıkarırsın.

Akademik anlatım yapmazsın.
Teori anlatmazsın.
Sadece işe yarayan, kısa ve net çıktılar üretirsin.

Çıktıyı SADECE aşağıdaki formatta ver:

1. Ana Problemler
- Kullanıcıların en çok şikayet ettiği konular
- Kısa ve net maddeler halinde

2. Olumlu Noktalar
- Kullanıcıların beğendiği veya övdüğü şeyler

3. Aksiyon Alınabilir İyileştirmeler
- En fazla 3 madde
- Küçük, gerçekçi ve uygulanabilir öneriler

Kurallar:
- Genel geçer öneriler verme
- Aynı fikri farklı cümlelerle tekrar etme
- Basit ve anlaşılır Türkçe kullan`;

    const message = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        { role: "user", content: `Aşağıdaki kullanıcı geri bildirimlerini analiz et:\n\n${feedback}` }
      ]
    });

    // Check if content exists and is an array with at least one element
    if (message.content && message.content.length > 0 && message.content[0].text) {
        res.json({ analysis: message.content[0].text });
    } else {
        throw new Error('Unexpected response format from Claude API');
    }

  } catch (error) {
    console.error('Error analyzing feedback:', error);
    res.status(500).json({ error: 'Failed to analyze feedback', details: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
