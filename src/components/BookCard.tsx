import Image from "next/image";

interface BookCardProps {
  title: string;
  author: string;
  category: string;
  image: string;
}

export default function BookCard({
  title,
  author,
  category,
  image,
}: BookCardProps) {
  return (
    <div className="overflow-hidden rounded-md border border-[#334155] bg-[#1E293B]">
      <div className="relative aspect-3/4 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
      </div>

      <div className="p-3">
        <span className="rounded-full bg-[#334155] px-2 py-1 text-[10px] text-[#F8FAFC]">
          {category}
        </span>

        <h3 className="mt-3 truncate font-semibold text-[#F8FAFC]">{title}</h3>

        <p className="mt-1 truncate text-xs text-[#94A3B8]">by {author}</p>

        <button className="mt-3 w-full rounded-md bg-[#4F46E5] px-3 py-2 text-xs font-medium text-[#F8FAFC] transition hover:bg-[#4338CA]">
          View Details
        </button>
      </div>
    </div>
  );
}
