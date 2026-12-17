import { Button } from "#engine/core/ui/elements/button"
import { Panel } from "#engine/core/ui/elements/panel"
import { UISystem } from "#engine/core/ui/system"
import { Color } from "#engine/lib/color"

export function createUI() {
	const ui = new UISystem({ width: 200, height: 200 })

	const panel1 = new Panel()
	panel1.x = 10
	panel1.y = 10
	panel1.width = 180
	panel1.height = 180
	panel1.backgroundColor = Color.fromHex("#00000088")
	panel1.borderColor = Color.TRANSPARENT

	const button = new Button()
	button.x = 20
	button.y = 20
	button.width = 100
	button.height = 40

	panel1.appendChild(button)

	ui.root.appendChild(panel1)

	ui.render()

	return ui
}
