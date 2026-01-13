import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface MovieCardProps {
  id: number;
  title: string;
  description: string;
  posterURL: string;
  rating: number;
}

const MovieCard = ({ id, title, description, posterURL, rating }: MovieCardProps) => {
  return (
    <Link to={`/movie/${id}`}>
      <Card className="group overflow-hidden bg-card border-card-border hover:border-primary/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-movie cursor-pointer">
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={posterURL}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-1 text-rating">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-semibold">{rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2">{description}</p>
        <div className="flex items-center gap-1 mt-3 text-rating">
          <Star className="w-4 h-4 fill-current" />
          <span className="font-medium text-sm">{rating.toFixed(1)}</span>
        </div>
      </CardContent>
      </Card>
    </Link>
  );
};

export default MovieCard;
