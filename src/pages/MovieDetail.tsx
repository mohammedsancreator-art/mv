import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Movie } from "@/types/movie";

interface MovieDetailProps {
  movies: Movie[];
}

const MovieDetail = ({ movies }: MovieDetailProps) => {
  const { id } = useParams<{ id: string }>();
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Movie not found</h1>
        <Link to="/">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container py-4">
          <Link to="/">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Movies
            </Button>
          </Link>
        </div>
      </header>

      {/* Movie Content */}
      <main className="container py-8 animate-fade-in">
        <div className="grid md:grid-cols-[300px_1fr] gap-8">
          {/* Poster */}
          <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-movie">
            <img
              src={movie.posterURL}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-display text-foreground mb-4">
                {movie.title}
              </h1>
              <div className="flex items-center gap-2 text-rating">
                <Star className="w-6 h-6 fill-current" />
                <span className="text-2xl font-semibold">{movie.rating.toFixed(1)}</span>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Description</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {movie.description}
              </p>
            </div>

            {/* Trailer */}
            {movie.trailerURL && (
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">Trailer</h2>
                <div className="relative aspect-video rounded-xl overflow-hidden shadow-movie">
                  <iframe
                    src={movie.trailerURL}
                    title={`${movie.title} Trailer`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MovieDetail;
