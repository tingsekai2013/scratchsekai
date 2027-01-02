(function (Scratch) {
    "use strict";

    if (!Scratch.extensions.unsandboxed) {
        throw new Error("This extension must run unsandboxed!");
    }

    const vm = Scratch.vm;

    class SpriteLayers {
        getInfo() {
            return {
                id: "spritelayers",
                name: "Sprite Layers",
                color1: "#9966FF",
                color2: "#855CD6",
                blocks: [
                    {
                        opcode: "goToLayer",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "go to layer of [SPRITE]",
                        arguments: {
                            SPRITE: {
                                type: Scratch.ArgumentType.STRING,
                                menu: "sprites"
                            }
                        }
                    }
                ],
                menus: {
                    sprites: {
                        acceptReporters: true,
                        items: "getSprites"
                    }
                }
            };
        }

        getSprites() {
            const sprites = vm.runtime.targets
                .filter(t => !t.isStage && t.isOriginal)
                .map(t => ({
                    text: t.getName(),
                    value: t.getName()
                }));

            return sprites.length ? sprites : [
                { text: "No sprites", value: "" }
            ];
        }

        goToLayer(args, util) {
            const target = util.target;
            const other = vm.runtime.getSpriteTargetByName(
                Scratch.Cast.toString(args.SPRITE)
            );

            if (!other || target.isStage || target === other) {
                return;
            }

            const difference =
                other.getLayerOrder() - target.getLayerOrder();

            if (difference > 0) {
                target.goForwardLayers(difference);
            } else if (difference < 0) {
                target.goBackwardLayers(-difference);
            }
        }
    }

    Scratch.extensions.register(new SpriteLayers());
})(Scratch);
