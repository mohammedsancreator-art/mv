import { useState, useEffect } from "react";
import { Film, Clapperboard } from "lucide-react";
import { Link } from "react-router-dom";
import MovieList from "@/components/MovieList";
import Filter from "@/components/Filter";
import AddMovieForm from "@/components/AddMovieForm";
import { Movie } from "@/types/movie";

interface IndexProps {
  movies: Movie[];
  onAddMovie: (movie: Omit<Movie, "id">) => void;
}

const Index = ({ movies, onAddMovie }: IndexProps) => {
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>(movies);

  useEffect(() => {
    const filtered = movies.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
      const matchesRating = movie.rating >= ratingFilter;
      return matchesTitle && matchesRating;
    });
    setFilteredMovies(filtered);
  }, [movies, titleFilter, ratingFilter]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Clapperboard className="w-5 h-5 text-primary" />
              </div>
              <h1 className="text-2xl font-bold font-display text-foreground">
                MovieVault
              </h1>
            </Link>
            <AddMovieForm onAddMovie={onAddMovie} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8 animate-fade-in">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Film className="w-4 h-4" />
            <span className="text-sm font-medium">Your Personal Movie Collection</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-foreground mb-4">
            Discover & Track Movies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Build your personal movie collection, rate your favorites, and never forget what to watch next.
          </p>
        </div>

        {/* Filter */}
        <Filter
          titleFilter={titleFilter}
          ratingFilter={ratingFilter}
          onTitleChange={setTitleFilter}
          onRatingChange={setRatingFilter}
        />

        {/* Movie Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            Showing <span className="text-foreground font-semibold">{filteredMovies.length}</span> of{" "}
            <span className="text-foreground font-semibold">{movies.length}</span> movies
          </p>
        </div>

        {/* Movie List */}
        <MovieList movies={filteredMovies} />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16 py-8">
        <div className="container text-center text-muted-foreground text-sm">
          <p>Built with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
