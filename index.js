/**
 * CloseRouter provider for SillyTavern.
 *
 * Adds CloseRouter to the Chat Completion source list, in the "Custom Providers" group.
 * The extension only describes the connection. It never connects on its own and never stores or
 * reads a key: the user picks the provider, chooses a key and clicks Connect.
 *
 * Based on https://github.com/SillyTavern/Extension-ProviderExample (AGPL-3.0).
 */
/* global SillyTavern */
import { model_list } from '../../../openai.js';

// Types from SillyTavern, so your editor completes and checks the blocks below.
// They resolve when this folder sits in SillyTavern's public/scripts/extensions/third-party/ folder,
// which is where you develop an extension. They are comments only and change nothing at runtime.
/** @typedef {import('../../../custom-providers.js').CustomProviderDefaults} CustomProviderDefaults */
/** @typedef {import('../../../custom-providers.js').ModelSetup} ModelSetup */
/** @typedef {import('../../../custom-providers.js').AuthPolicy} AuthPolicy */
/** @typedef {import('../../../custom-providers.js').Registration} Registration */

const PROVIDER_ID = 'closerouter';
const PROVIDER_LABEL = 'CloseRouter';

const SITE = 'https://closerouter.dev';
const UTM = 'utm_source=sillytavern&utm_medium=extension&utm_campaign=st-ext';
const KEY_URL = `${SITE}/register?${UTM}&utm_content=get-key`;

/** @type {CustomProviderDefaults} */
const CONNECTION = {
    custom_url: 'https://api.closerouter.dev/v1',
};

/** Roleplay-friendly models shown as one-click picks in the provider card. */
const PICKS = [
    { id: 'z-ai/glm-5.3-flash-uncensored', label: 'GLM 5.3 Flash Uncensored' },
    { id: 'deepseek/deepseek-v4.1-flash-1214-uncensored', label: 'DeepSeek V4.1 Flash 1214 Uncensored' },
    { id: 'moonshotai/kimi-k3.1-pro-uncensored', label: 'Kimi K3.1 Pro Uncensored' },
];

/** @type {ModelSetup} */
const MODELS = { mode: 'discover', suggestions: PICKS };

/** @type {AuthPolicy} */
const AUTH = { mode: 'bearer', required: true };

const LINKS = {
    documentationUrl: `${SITE}/docs?${UTM}&utm_content=docs`,
    note: 'Create a key at closerouter.dev. New accounts get $1 after linking Telegram.',
};

const LOG_PREFIX = `[Provider: ${PROVIDER_LABEL}]`;
/** @type {Registration|null} */
let registration = null;

/** Whether this provider is the connection that is selected right now. */
function isActive() {
    return Boolean(registration) && SillyTavern.getContext().customProviders.active() === registration.id;
}

/** Selects a model the same way typing its ID does, so SillyTavern saves it as usual. */
function pickModel(id) {
    const input = document.getElementById('custom_model_id');
    if (!(input instanceof HTMLInputElement)) {
        return;
    }
    input.value = id;
    input.dispatchEvent(new Event('input', { bubbles: true }));
}

/** CloseRouter also lists image, video and audio models. Leaves only the ones that can chat in the dropdown. */
function hideNonChatModels() {
    if (!isActive()) {
        return;
    }
    const hidden = new Set(model_list
        .filter(model => Array.isArray(model.endpoints) && Array.isArray(model.architecture?.output_modalities))
        .filter(model => !model.endpoints.includes('chat') || !model.architecture.output_modalities.includes('text'))
        .map(model => model.id));
    for (const option of document.querySelectorAll('.model_custom_select option')) {
        if (option instanceof HTMLOptionElement && hidden.has(option.value) && !option.selected) {
            option.remove();
        }
    }
}

/** Puts the key link and model picks into the provider card. SillyTavern empties that area when another connection takes over. */
function renderCard() {
    const slot = document.getElementById('custom_provider_extension_settings');
    if (!slot || !isActive() || slot.childElementCount) {
        return;
    }

    const link = document.createElement('a');
    link.className = 'menu_button menu_button_icon';
    link.href = KEY_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Get an API key';

    const title = document.createElement('div');
    title.textContent = 'Uncensored models for roleplay';

    const picks = document.createElement('div');
    picks.className = 'flex-container';
    for (const model of PICKS) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'menu_button menu_button_icon';
        button.textContent = model.label;
        button.title = model.id;
        button.addEventListener('click', () => pickModel(model.id));
        picks.append(button);
    }
    slot.append(link, title, picks);
}

/** Runs on "activate" and "enable". Both can fire, so registering twice must be harmless. */
export function onActivate() {
    if (registration) {
        return;
    }

    const { customProviders, eventSource, eventTypes } = SillyTavern.getContext();
    if (!customProviders || customProviders.apiVersion !== 1) {
        console.warn(`${LOG_PREFIX} This SillyTavern version does not support Custom providers (API version 1). Nothing was added.`);
        return;
    }

    try {
        // SillyTavern works out which extension this call comes from, so there is no extension name to maintain here.
        registration = customProviders.register(PROVIDER_ID, {
            label: PROVIDER_LABEL,
            defaults: CONNECTION,
            models: MODELS,
            auth: AUTH,
            ...LINKS,
        });
    } catch (error) {
        // An invalid definition is rejected with a message that names the field.
        console.error(`${LOG_PREFIX} Could not register the provider:`, error);
        return;
    }

    eventSource.on(eventTypes.ONLINE_STATUS_CHANGED, hideNonChatModels);
    eventSource.on(eventTypes.CUSTOM_CONNECTION_CHANGED, renderCard);
    eventSource.on(eventTypes.CHATCOMPLETION_SOURCE_CHANGED, renderCard);
    renderCard();
}

/** Runs on "disable", "delete" and "clean". Connections the user saved keep working without the extension. */
export function onDisable() {
    if (!registration) {
        return;
    }

    const { eventSource, eventTypes } = SillyTavern.getContext();
    eventSource.removeListener(eventTypes.ONLINE_STATUS_CHANGED, hideNonChatModels);
    eventSource.removeListener(eventTypes.CUSTOM_CONNECTION_CHANGED, renderCard);
    eventSource.removeListener(eventTypes.CHATCOMPLETION_SOURCE_CHANGED, renderCard);
    registration.unregister();
    registration = null;
    // SillyTavern empties the inputs area as well; this keeps it tidy even on an older version.
    document.getElementById('custom_provider_extension_settings')?.replaceChildren();
}
