import { LanguageName } from "quicktype-core"

export interface Command {
  icon: { light: string; dark: string }
  name: string
  lang: LanguageName
}
