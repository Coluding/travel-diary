import OpenAI from 'openai';

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

if (!apiKey) {
  console.warn('VITE_OPENAI_API_KEY is not set. AI features will not work.');
}

export const openai = new OpenAI({
  apiKey: apiKey || '',
  dangerouslyAllowBrowser: true, // Required for client-side usage
});

export async function generateCompletion(prompt: string, model: string = 'gpt-3.5-turbo'): Promise<string> {
  if (!apiKey) {
    throw new Error('OpenAI API key is not configured');
  }

  try {
    const response = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    return content;
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw error;
  }
}

export async function generateDestinationRecommendations(
  visitedLocations: string[],
  preferences: string,
  budget: string,
  season: string
): Promise<string> {
  const prompt = `Du bist ein Reiseexperte. Basierend auf der Reisehistorie und Vorlieben, schlage 3-5 fantastische Reiseziele vor.

Besuchte Orte: ${visitedLocations.join(', ')}
Reise-Vorlieben: ${preferences}
Budget: ${budget}
Bevorzugte Jahreszeit: ${season}

Für jedes Reiseziel, gib an:
1. Name des Reiseziels
2. Warum es perfekt passt (basierend auf der Reisehistorie)
3. Beste Reisezeit
4. Geschätztes Budget
5. Top 3 Sehenswürdigkeiten

**WICHTIG**: Formatiere die Antwort als Markdown mit:
- **Fettdruck** für Überschriften und wichtige Begriffe
- Nummerierte Listen für Reiseziele
- Bullet Points für Details
- Klare Struktur mit Absätzen

Antworte auf Deutsch und mache es ansprechend und übersichtlich!`;

  return generateCompletion(prompt);
}

export async function generateJourneySuggestions(
  currentJourneyLocations: string[],
  travelStyle: string,
  duration: string,
  budget: string
): Promise<string> {
  const prompt = `Du bist ein Reiseplaner. Basierend auf der aktuellen Reise und dem Reisestil, schlage 3-4 fantastische nächste Reiseziele vor.

Aktuelle Reiseorte: ${currentJourneyLocations.join(', ')}
Reisestil: ${travelStyle}
Typische Reisedauer: ${duration}
Budget: ${budget}

Für jeden Vorschlag, gib an:
1. Name des Reiseziels
2. Warum es ein perfekter nächster Schritt ist
3. Wie man von der aktuellen Reise dorthin kommt
4. Geschätzte Dauer
5. Wichtigste Erlebnisse

**WICHTIG**: Formatiere die Antwort als Markdown mit:
- **Fettdruck** für Überschriften und Reiseziele
- Nummerierte Listen für die Vorschläge
- Bullet Points für Details
- Klare Struktur mit Absätzen

Antworte auf Deutsch und gib praktische Reisetipps!`;

  return generateCompletion(prompt);
}

export async function generateJourneySummary(
  journeyName: string,
  locations: string[],
  entryCount: number,
  duration: string
): Promise<string> {
  const prompt = `Write an engaging travel summary for a journey called "${journeyName}".

Journey details:
- Locations visited: ${locations.join(', ')}
- Number of entries: ${entryCount}
- Duration: ${duration}

Create a compelling summary that:
1. Captures the essence of the journey
2. Highlights the diversity of experiences
3. Includes interesting statistics
4. Ends with a memorable takeaway

Keep it to 2-3 paragraphs, engaging and personal.`;

  return generateCompletion(prompt);
}

export async function generateTravelTips(
  locations: string[],
  travelStyle: string
): Promise<string> {
  const prompt = `You are an experienced travel guide. Based on these locations and travel style, provide practical travel tips.

Locations: ${locations.join(', ')}
Travel style: ${travelStyle}

Provide:
1. 3-4 practical tips for these destinations
2. Cultural insights
3. Hidden gems or local recommendations
4. Common mistakes to avoid

Format as helpful, actionable advice.`;

  return generateCompletion(prompt);
}

export async function generateLocationActivities(
  location: string,
  activityType: string,
  duration: string
): Promise<string> {
  const activityTypeMap: Record<string, string> = {
    all: 'alle Arten von Aktivitäten',
    sightseeing: 'Sehenswürdigkeiten und Besichtigungen',
    food: 'kulinarische Erlebnisse, Restaurants und lokale Spezialitäten',
    nature: 'Natur- und Outdoor-Aktivitäten',
    culture: 'kulturelle Aktivitäten, Museen und Veranstaltungen',
    adventure: 'Abenteuer- und Sportaktivitäten',
    relaxation: 'Entspannung und Wellness',
  };

  const durationMap: Record<string, string> = {
    'half-day': 'einen halben Tag',
    'full-day': 'einen ganzen Tag',
    'multi-day': 'mehrere Tage',
    flexible: 'flexibel',
  };

  const prompt = `Du bist ein lokaler Reiseexperte für ${location}. Erstelle eine detaillierte Liste von Aktivitäten und Empfehlungen.

Ort: ${location}
Art der Aktivitäten: ${activityTypeMap[activityType] || activityType}
Zeitrahmen: ${durationMap[duration] || duration}

Bitte gib folgende Informationen auf Deutsch:

1. **Top-Aktivitäten**: 5-8 konkrete Aktivitäten mit kurzer Beschreibung
2. **Geheimtipps**: 2-3 weniger bekannte Orte oder Erlebnisse
3. **Praktische Tipps**:
   - Beste Tageszeit für Besuche
   - Ungefähre Kosten
   - Wie man dorthin kommt
4. **Lokale Empfehlungen**: Restaurants, Cafés oder besondere Orte

Formatiere die Antwort übersichtlich und ansprechend. Sei spezifisch und praktisch!`;

  return generateCompletion(prompt);
}

