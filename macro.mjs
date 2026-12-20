/**
 * Create a macro to invoke a function from data dropped in a macro bar slot.
 * @param data
 * @param slot
 */
export default async function tryCreateMacro(data, slot) {
    if (!data.uuid || !data.function) {
        return;
    }

    data.argsLiteral ??= "";

    const command = `const object = await fromUuid("${data.uuid}");
object.${data.function}(${data.argsLiteral});`;

    const macro = await Macro.create({
        // only add img when we provide it to not override the defaults
        ...(data?.img ? { img: data.img } : {}),
        name: data.macroName,
        type: "script",
        command: command,
        flags: { sentiment: { macroClass: data.macroType } },
    });

    game.user.assignHotbarMacro(macro, slot);
}
