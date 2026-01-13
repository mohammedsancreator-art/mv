import { useState } from "react";
import { Plus, Film, Star, FileText, Image, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Movie } from "@/types/movie";

interface AddMovieFormProps {
  onAddMovie: (movie: Omit<Movie, "id">) => void;
}

const AddMovieForm = ({ onAddMovie }: AddMovieFormProps) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState("");
  const [trailerURL, setTrailerURL] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !posterURL || !rating) return;

    onAddMovie({
      title,
      description,
      posterURL,
      rating: parseFloat(rating),
      trailerURL,
    });

    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating("");
    setTrailerURL("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
          <Plus className="w-4 h-4" />
          Add Movie
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-card-border">
        <DialogHeader>
          <DialogTitle className="text-foreground flex items-center gap-2">
            <Film className="w-5 h-5 text-primary" />
            Add New Movie
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="movie-title" className="text-foreground flex items-center gap-2">
              <Film className="w-4 h-4" />
              Title
            </Label>
            <Input
              id="movie-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter movie title"
              className="bg-background border-input"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="movie-description" className="text-foreground flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Description
            </Label>
            <Textarea
              id="movie-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter movie description"
              className="bg-background border-input resize-none"
              rows={3}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="movie-poster" className="text-foreground flex items-center gap-2">
              <Image className="w-4 h-4" />
              Poster URL
            </Label>
            <Input
              id="movie-poster"
              value={posterURL}
              onChange={(e) => setPosterURL(e.target.value)}
              placeholder="https://example.com/poster.jpg"
              className="bg-background border-input"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="movie-trailer" className="text-foreground flex items-center gap-2">
              <Video className="w-4 h-4" />
              Trailer URL (YouTube Embed)
            </Label>
            <Input
              id="movie-trailer"
              value={trailerURL}
              onChange={(e) => setTrailerURL(e.target.value)}
              placeholder="https://www.youtube.com/embed/..."
              className="bg-background border-input"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="movie-rating" className="text-foreground flex items-center gap-2">
              <Star className="w-4 h-4 text-rating" />
              Rating (0-10)
            </Label>
            <Input
              id="movie-rating"
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              placeholder="8.5"
              className="bg-background border-input"
              required
            />
          </div>
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Add Movie
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddMovieForm;
