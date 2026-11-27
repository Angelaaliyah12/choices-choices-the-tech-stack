
const BASE_URL = "https://fdnd-agency.directus.app/items";

export default async function () {
  try {
    const response = await fetch(
      `${BASE_URL}/hvana_barometer_responses?fields=score&limit=1000`
    );

    if (!response.ok) {
      console.error(await response.text());
      return { average: null, voteCount: 0 };
    }

    const { data: votes } = await response.json();

    const total = votes.reduce((sum, vote) => sum + vote.score, 0);

    const average = votes.length
      ? (total / votes.length).toFixed(1)
      : null;

    return {
      average,
      voteCount: votes.length,
    };
  } catch (error) {
    console.error(error);
    return { average: null, voteCount: 0 };
  }
}
