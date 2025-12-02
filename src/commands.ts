import { Command } from "@models/command.model"

export const commands: Command[] = [
  {
    icon: { light: "Dart.svg", dark: "Dart.svg" },
    name: "Dart",
    lang: "dart",
  },
  {
    icon: { light: "csharp.svg", dark: "csharp.svg" },
    name: "CSharp",
    lang: "csharp",
  },
  {
    icon: { light: "Go-light.svg", dark: "Go-dark.svg" },
    name: "Golang",
    lang: "golang",
  },
  {
    icon: { light: "TypeScript.svg", dark: "TypeScript.svg" },
    name: "Typescript",
    lang: "ts",
  },
  {
    icon: { light: "Zod.svg", dark: "Zod.svg" },
    name: "Zod (TS)",
    lang: "typescript-zod",
  },
  {
    icon: { light: "Rust-light.svg", dark: "Rust-light.svg" },
    name: "Rust",
    lang: "rust",
  },
]
