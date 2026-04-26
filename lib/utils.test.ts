import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn utility function", () => {
    it("should merge basic class names", () => {
        const result = cn("px-2", "py-1");
        expect(result).toContain("px-2");
        expect(result).toContain("py-1");
    });

    it("should handle empty inputs", () => {
        const result = cn();
        expect(result).toBe("");
    });

    it("should handle null and undefined values", () => {
        const result = cn("px-2", null, undefined, "py-1");
        expect(result).toContain("px-2");
        expect(result).toContain("py-1");
    });

    it("should handle conditional classes", () => {
        const isActive = true;
        const result = cn("px-2", isActive && "bg-blue-500");
        expect(result).toContain("px-2");
        expect(result).toContain("bg-blue-500");
    });

    it("should handle false conditional classes", () => {
        const isActive = false;
        const result = cn("px-2", isActive && "bg-blue-500");
        expect(result).toContain("px-2");
        expect(result).not.toContain("bg-blue-500");
    });

    it("should resolve conflicting Tailwind classes with proper precedence", () => {
        // twMerge should handle conflicting classes - last one should win
        const result = cn("bg-red-500", "bg-blue-500");
        expect(result).toContain("bg-blue-500");
        expect(result).not.toContain("bg-red-500");
    });

    it("should handle arrays of classes", () => {
        const result = cn(["px-2", "py-1"], "text-lg");
        expect(result).toContain("px-2");
        expect(result).toContain("py-1");
        expect(result).toContain("text-lg");
    });

    it("should handle objects with boolean values", () => {
        const result = cn({
            "px-2": true,
            "py-1": false,
            "text-lg": true,
        });
        expect(result).toContain("px-2");
        expect(result).toContain("text-lg");
        expect(result).not.toContain("py-1");
    });
});
