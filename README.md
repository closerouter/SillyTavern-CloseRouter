# CloseRouter for SillyTavern

Adds **CloseRouter** to SillyTavern's Chat Completion sources.

[CloseRouter](https://closerouter.dev/?utm_source=github&utm_medium=readme&utm_campaign=st-ext) is a paid API gateway: one key and one balance for Claude, GPT, Gemini, DeepSeek, GLM, Kimi and other models, including uncensored ones for roleplay. This extension is made and maintained by CloseRouter.

[Инструкция на русском](#на-русском)

## Requirements

- SillyTavern 1.20.0 or newer.
- A CloseRouter account and API key: [create one](https://closerouter.dev/register?utm_source=github&utm_medium=readme&utm_campaign=st-ext). New accounts get $1 after linking Telegram.

## Install

1. In SillyTavern, open **Extensions > Install extension**.
2. Paste `https://github.com/closerouter/SillyTavern-CloseRouter` and confirm.

## Connect

1. Open **API Connections** and set **API** to **Chat Completion**.
2. Under **Chat Completion Source**, pick **CloseRouter** in the **Custom Providers** group.
3. Enter your API key, or pick one you saved before.
4. Click **Connect**, then choose a model.

## Models for roleplay

The provider card has one-click picks. Any other model from the [catalog](https://closerouter.dev/models?utm_source=github&utm_medium=readme&utm_campaign=st-ext) works too.

| Model | ID |
| --- | --- |
| GLM 5.3 Flash Uncensored | `z-ai/glm-5.3-flash-uncensored` |
| DeepSeek V4.1 Flash 1214 Uncensored | `deepseek/deepseek-v4.1-flash-1214-uncensored` |
| Kimi K3.1 Pro Uncensored | `moonshotai/kimi-k3.1-pro-uncensored` |

## Good to know

- The model list shows chat models only. CloseRouter's image, video and audio models are not used by this extension.
- The extension never connects on its own and never stores or reads your key. SillyTavern keeps the key.
- Your prompts go to CloseRouter and to the provider that runs the chosen model.
- Usage is billed to your CloseRouter balance. Prices are in the catalog.

## Support

- Documentation: <https://closerouter.dev/docs>
- Problems with this extension: open an issue in this repository.
- Problems with SillyTavern itself belong in the [SillyTavern issue tracker](https://github.com/SillyTavern/SillyTavern/issues).

## На русском

1. Нужен SillyTavern 1.20.0 или новее и [ключ CloseRouter](https://closerouter.dev/register?utm_source=github&utm_medium=readme&utm_campaign=st-ext). За привязку Telegram новым аккаунтам начисляется $1.
2. **Extensions > Install extension**, вставьте `https://github.com/closerouter/SillyTavern-CloseRouter`.
3. **API Connections > Chat Completion**, источник **CloseRouter** в группе **Custom Providers**.
4. Введите ключ, нажмите **Connect** и выберите модель. Модели для ролевых игр выбираются одной кнопкой.

## License

AGPL-3.0. Based on the [SillyTavern provider extension example](https://github.com/SillyTavern/Extension-ProviderExample).
