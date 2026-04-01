"use client";
import { useState } from "react";

export default function LanguagePhrasebookPage() {
  const [language, setLanguage] = useState("");
  const [level, setLevel] = useState("");
  const [purpose, setPurpose] = useState("");
  const [region, setRegion] = useState("");
  const [customPhrases, setCustomPhrases] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a language expert and travel guide. Create a practical language phrasebook for traveling in ${region ? region + ' with ' : ''}${language} for:

- Proficiency Level: ${level}
- Purpose of Travel: ${purpose}
- Region / Country: ${region}
- Custom Phrases Needed: ${customPhrases}

Create a comprehensive phrasebook covering:
1. Essential Greetings & Basics — Hello, goodbye, please, thank you, yes, no, sorry
2. Getting Around — Directions, transportation, asking for help
3. Accommodation — Hotel check-in, reservations, complaints
4. Dining Out — Ordering food, dietary restrictions, paying the bill
5. Shopping & Bargaining — Prices, sizes, colors, paying
6. Emergency Phrases — Doctor, hospital, police, lost item
7. Social & Cultural — Making friends, small talk, cultural niceties
8. Numbers & Time — Counting, days of week, telling time
9. ${customPhrases ? 'Custom Phrases: ' + customPhrases : 'Bonus Idioms & Slang — Common expressions locals actually use'}

For each phrase provide: English | Native Script | Phonetic Pronunciation | Usage Context. Focus on ${level} level phrases that are most useful for ${purpose} travelers.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-teal-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(175, 80%, 40%)" }}>
            🗣️ AI Language Phrasebook
          </h1>
          <p className="text-gray-400">Get essential phrases with pronunciation guides for any destination</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800/80 rounded-2xl p-6 space-y-4 shadow-xl mb-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Language</label>
              <select value={language} onChange={e => setLanguage(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-400 transition">
                <option value="">Select language</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="Italian">Italian</option>
                <option value="German">German</option>
                <option value="Japanese">Japanese</option>
                <option value="Korean">Korean</option>
                <option value="Mandarin Chinese">Mandarin Chinese</option>
                <option value="Thai">Thai</option>
                <option value="Vietnamese">Vietnamese</option>
                <option value="Portuguese">Portuguese</option>
                <option value="Arabic">Arabic</option>
                <option value="Hindi">Hindi</option>
                <option value="Turkish">Turkish</option>
                <option value="Greek">Greek</option>
                <option value="Russian">Russian</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Proficiency Level</label>
              <select value={level} onChange={e => setLevel(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-400 transition">
                <option value="">Select level</option>
                <option value="Complete Beginner (zero knowledge)">Complete Beginner (zero knowledge)</option>
                <option value="Beginner (a few basics)">Beginner (a few basics)</option>
                <option value="Pre-Intermediate">Pre-Intermediate</option>
                <option value="Intermediate (can have basic conversations)">Intermediate</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Purpose of Travel</label>
              <select value={purpose} onChange={e => setPurpose(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-400 transition">
                <option value="">Select purpose</option>
                <option value="Tourism & Sightseeing">Tourism & Sightseeing</option>
                <option value="Business Travel">Business Travel</option>
                <option value="Backpacking">Backpacking</option>
                <option value="Studying Abroad">Studying Abroad</option>
                <option value="Moving / Relocating">Moving / Relocating</option>
                <option value="Medical Travel">Medical Travel</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Region / Country</label>
              <input value={region} onChange={e => setRegion(e.target.value)} required placeholder="e.g. Spain, Japan, Morocco" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-teal-400 transition" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Custom Phrases Needed (optional)</label>
              <input value={customPhrases} onChange={e => setCustomPhrases(e.target.value)} placeholder="e.g. Phrases for hiking, asking about allergies, photography requests" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-teal-400 transition" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(175, 80%, 40%)" }}>
            {loading ? "🗣️ Building Phrasebook..." : "📖 Generate Phrasebook"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/80 rounded-2xl p-6 shadow-xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(175, 80%, 40%)" }}>Your {language} Phrasebook</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
