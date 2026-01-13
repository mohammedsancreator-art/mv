import { Search, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface FilterProps {
  titleFilter: string;
  ratingFilter: number;
  onTitleChange: (value: string) => void;
  onRatingChange: (value: number) => void;
}

const Filter = ({ titleFilter, ratingFilter, onTitleChange, onRatingChange }: FilterProps) => {
  return (
    <div className="bg-card/50 backdrop-blur-sm border border-card-border rounded-xl p-6 mb-8">
      <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <Search className="w-5 h-5 text-primary" />
        Filter Movies
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="title" className="text-foreground">Search by Title</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="title"
              type="text"
              placeholder="Enter movie title..."
              value={titleFilter}
              onChange={(e) => onTitleChange(e.target.value)}
              className="pl-10 bg-background border-input focus:border-primary"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-foreground flex items-center gap-2">
            <Star className="w-4 h-4 text-rating fill-rating" />
            Minimum Rating: {ratingFilter.toFixed(1)}
          </Label>
          <Slider
            value={[ratingFilter]}
            onValueChange={(value) => onRatingChange(value[0])}
            min={0}
            max={10}
            step={0.5}
            className="py-4"
          />
        </div>
      </div>
    </div>
  );
};

export default Filter;
