
 // @vitest-environment jsdom

 import { describe, it, expect, beforeEach } from "vitest";

 import {
     saveLocal,
     getLocal,
     removeLocal,
     saveSession,
     getSession,
     removeSession,
     saveFormDraft,
     getFormDraft,
     clearFormDraft
 } from "../utils/storageManager.js";
 
 describe("Storage Manager", () => {
     beforeEach(() => {
         localStorage.clear();
         sessionStorage.clear();
     });
 
     it("should save data in LocalStorage", () => {
         expect(saveLocal("books", [{ title: "Java" }])).toBe(true);
     });
 
     it("should retrieve saved LocalStorage data", () => {
         saveLocal("books", [{ title: "Java" }]);
         expect(getLocal("books")).toEqual([{ title: "Java" }]);
     });
 
     it("should return fallback for missing LocalStorage data", () => {
         expect(getLocal("missing", [])).toEqual([]);
     });
 
     it("should remove LocalStorage data", () => {
         saveLocal("books", []);
         expect(removeLocal("books")).toBe(true);
         expect(getLocal("books")).toBeNull();
     });
 
     it("should save data in SessionStorage", () => {
         expect(saveSession("draft", { title: "Java" })).toBe(true);
     });
 
     it("should retrieve SessionStorage data", () => {
         saveSession("draft", { title: "Java" });
         expect(getSession("draft")).toEqual({ title: "Java" });
     });
 
     it("should preserve form drafts", () => {
         saveFormDraft({
             title: "Java Basics",
             author: "John",
             category: "Technology"
         });
 
         expect(getFormDraft().title).toBe("Java Basics");
     });
 
     it("should clear form drafts", () => {
         saveFormDraft({ title: "Java" });
         expect(clearFormDraft()).toBe(true);
         expect(getFormDraft().title).toBe("");
     });
 
     it("should handle invalid JSON safely", () => {
         localStorage.setItem("broken", "{invalid json");
         expect(getLocal("broken", [])).toEqual([]);
     });
 });
 