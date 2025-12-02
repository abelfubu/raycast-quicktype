import {
  ActionPanel,
  Action,
  Icon,
  Grid,
  Clipboard,
  showHUD,
  showToast,
  Toast,
  environment,
} from "@raycast/api"

import { quicktypeJSON } from "@libs/quicktype/quicktype"
import type { Command } from "@models/command.model"

import { commands } from "./commands"

async function handleAction(command: Command): Promise<void> {
  const toast = await showToast({
    style: Toast.Style.Animated,
    title: "Creating your type",
  })

  try {
    const json = await Clipboard.readText()

    const { lines } = await quicktypeJSON(command.lang, "Root", json!)

    await Clipboard.copy(lines.join("\n"))

    await showHUD("Type copied to clipboard!")
  } catch (error) {
    toast.style = Toast.Style.Failure
    toast.title = "Error parsing JSON"
    toast.message = String(error)
  }
}

export default function Command() {
  return (
    <Grid columns={6} inset={Grid.Inset.Large}>
      {commands.map((command) => (
        <Grid.Item
          content={command.icon[environment.appearance]}
          key={command.lang}
          title={command.name}
          keywords={[command.lang]}
          actions={
            <ActionPanel>
              <Action
                title="Generate Type"
                icon={Icon.Cog}
                onAction={async () => handleAction(command)}
              />
            </ActionPanel>
          }
        />
      ))}
    </Grid>
  )
}
