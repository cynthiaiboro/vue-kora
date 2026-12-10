# Tabs

![Tabs](../assets/tabs.png)

A set of panels, one visible at a time, switched by a row (or column) of tab buttons. Built as four cooperating pieces — `Tabs`, `TabList`, `Tab`, `TabPanel` — rather than one monolithic component, so you control exactly what markup sits between the tab list and its panels.

## When to use it

Use `Tabs` to let a user switch between views of **related** content on the same page without navigating away (account settings sections, different views of the same dataset). If the "tabs" actually represent different pages/URLs, use real navigation (links) instead — tabs imply the content swaps in place.

## Pieces

| Component | Role |
| --- | --- |
| `Tabs` | Owns the `modelValue` (active tab) and provides shared state to its children. Wraps everything. |
| `TabList` | The `role="tablist"` container. Handles all arrow-key/Home/End navigation. |
| `Tab` | One `role="tab"` button. Takes a `value` prop matching a `TabPanel`. |
| `TabPanel` | One `role="tabpanel"`. Takes a `value` prop matching a `Tab`; only the one matching `Tabs`' current `modelValue` is visible. |

## Props

**`Tabs`**

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `string` | — | **Required.** The active tab's `value` |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Determines whether Left/Right or Up/Down move between tabs |

**`Tab`** / **`TabPanel`**

| Prop | Type | Notes |
| --- | --- | --- |
| `value` | `string` | **Required.** Must match between a `Tab` and its corresponding `TabPanel` |
| `disabled` *(Tab only)* | `boolean` | Skips the tab during arrow-key navigation and blocks activation |

## Emits

`Tabs` emits `update:modelValue` (`string`) — bind with `v-model`.

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Tabs, TabList, Tab, TabPanel } from 'vue-kora'

const active = ref('account')
</script>

<template>
  <Tabs v-model="active">
    <TabList>
      <Tab value="account">Account</Tab>
      <Tab value="security">Security</Tab>
      <Tab value="notifications">Notifications</Tab>
    </TabList>

    <TabPanel value="account">Manage your account details here.</TabPanel>
    <TabPanel value="security">Update your password and 2FA settings.</TabPanel>
    <TabPanel value="notifications">Choose what you want to be notified about.</TabPanel>
  </Tabs>
</template>
```

Vertical orientation (e.g. a settings sidebar):

```vue
<template>
  <Tabs v-model="active" orientation="vertical" style="display: flex; gap: 1.5rem;">
    <TabList>
      <Tab value="account">Account</Tab>
      <Tab value="security">Security</Tab>
    </TabList>
    <div style="flex: 1;">
      <TabPanel value="account">...</TabPanel>
      <TabPanel value="security">...</TabPanel>
    </div>
  </Tabs>
</template>
```

## Accessibility notes

- Uses **roving tabindex**: only the active `Tab` has `tabindex="0"`; the rest are `tabindex="-1"`. This means Tab/Shift+Tab moves focus *into and out of* the whole tab list in one step, while arrow keys move *within* it — the standard expected behavior, and easy to get wrong if every tab were independently focusable.
- Arrow Right/Down (depending on `orientation`) and Left/Up move and **immediately activate** the next/previous tab (not just focus it) — this is the "automatic activation" variant of the APG tabs pattern, matching most users' expectations for simple content tabs.
- Home/End jump to the first/last tab.
- Each `Tab` is linked to its `TabPanel` via generated `aria-controls`/`id`/`aria-labelledby` pairs — you never need to manage those ids yourself, even with multiple `Tabs` instances on one page.
