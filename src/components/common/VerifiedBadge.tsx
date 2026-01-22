
import { Check } from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export const VerifiedBadge = ({ className }: { className?: string }) => {
    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className={`inline-flex items-center justify-center bg-blue-500 text-white rounded-full p-0.5 ml-1 ${className}`}>
                        <Check size={12} strokeWidth={3} />
                    </div>
                </TooltipTrigger>
                <TooltipContent className="bg-blue-600 text-white border-none">
                    <p className="font-medium text-xs">Verified Professional</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};
