// src/components/ui/ItemCard.tsx
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export interface ItemData {
    _id: string;
    title: string;
    shortDescription: string;
    price: number;
    category: string;
    rating: number;
    imageUrl: string;
}

export const ItemCard = ({ item }: { item: ItemData }) => {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[400px]"
        >
            <div className="relative h-48 w-full bg-slate-100 shrink-0">
                <Image
                    src={item.imageUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"}
                    alt={item.title}
                    fill
                    className="object-cover"
                />
                <span className="absolute top-2 right-2 bg-brand-dark/80 text-white text-xs px-2 py-1 rounded-md">
                    {item.category}
                </span>
            </div>

            <div className="p-4 flex flex-col flex-grow justify-between">
                <div>
                    <h3 className="font-semibold text-brand-dark text-lg line-clamp-1">{item.title}</h3>
                    <p className="text-slate-600 text-sm mt-1 line-clamp-2">{item.shortDescription}</p>
                </div>

                <div>
                    <div className="flex items-center justify-between text-sm py-2 border-t border-slate-100 my-2">
                        <span className="font-bold text-brand-primary">${item.price}</span>
                        <span className="text-amber-500 font-medium">★ {item.rating}</span>
                    </div>

                    <Link
                        href={`/items/${item._id}`}
                        className="block text-center w-full bg-brand-primary hover:bg-indigo-700 text-white font-medium py-2 rounded-lg text-sm transition"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};