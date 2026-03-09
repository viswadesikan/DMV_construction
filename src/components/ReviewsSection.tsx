import { Star } from "lucide-react";

const reviews = [
  { name: "Rajesh Kumar", text: "DMV Construction built our dream home with excellent quality. The DTCP approval process was handled smoothly. Highly recommended!", rating: 5 },
  { name: "Priya Selvam", text: "Very professional team. They completed our layout approval within the promised timeline. Great communication throughout.", rating: 5 },
  { name: "Murugan S.", text: "Best construction company in Dharmapuri. Their Vasthu planning service was exceptional. Our home is perfectly designed.", rating: 5 },
  { name: "Lakshmi Narayanan", text: "Trusted builders with transparent pricing. The building quality is outstanding and they use premium materials.", rating: 5 },
  { name: "Karthik Rajan", text: "DMV helped us with Local Body approval which we thought was impossible. Their expertise and connections are remarkable.", rating: 4 },
  { name: "Anitha Devi", text: "From plot purchase to construction completion, DMV handled everything. Truly a one-stop solution for construction needs.", rating: 5 },
];

const ReviewsSection = () => {
  return (
    <section className="py-16 md:py-20 bg-secondary/30" id="reviews">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-6 py-2">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            <span className="text-2xl font-black text-foreground">4.9</span>
            <span className="text-sm text-muted-foreground">/ 5.0 Rating</span>
          </div>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Customer Reviews
          </h2>
          <p className="text-muted-foreground">505+ Happy Customers Trust DMV Construction</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.name} className="premium-card rounded-2xl p-6">
              <div className="mb-3 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-border"}`}
                  />
                ))}
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">"{review.text}"</p>
              <p className="text-sm font-bold text-foreground">{review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
