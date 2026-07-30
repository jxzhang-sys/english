import { EpisodeList } from "@/components/EpisodeList";

export default function EpisodesPage() {
  return (
    <>
      <div className="page-intro">
        <h1>Episodes</h1>
        <p>
          Each one is a complete moment — three to eight minutes of modern life,
          written for you.
        </p>
      </div>
      <EpisodeList />
    </>
  );
}
