import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import Tabs from './Tabs.vue'
import TabList from './TabList.vue'
import Tab from './Tab.vue'
import TabPanel from './TabPanel.vue'

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Tabs>

export const Horizontal: Story = {
  render: () => ({
    components: { Tabs, TabList, Tab, TabPanel },
    setup() {
      const active = ref('account')
      return { active }
    },
    template: `
      <Tabs v-model="active" style="max-width: 420px;">
        <TabList>
          <Tab value="account">Account</Tab>
          <Tab value="security">Security</Tab>
          <Tab value="notifications">Notifications</Tab>
        </TabList>
        <TabPanel value="account">Manage your account details here.</TabPanel>
        <TabPanel value="security">Update your password and 2FA settings.</TabPanel>
        <TabPanel value="notifications">Choose what you want to be notified about.</TabPanel>
      </Tabs>
    `,
  }),
}

export const Vertical: Story = {
  render: () => ({
    components: { Tabs, TabList, Tab, TabPanel },
    setup() {
      const active = ref('account')
      return { active }
    },
    template: `
      <Tabs v-model="active" orientation="vertical" style="display:flex; gap:1.5rem; max-width: 480px;">
        <TabList>
          <Tab value="account">Account</Tab>
          <Tab value="security">Security</Tab>
          <Tab value="notifications">Notifications</Tab>
        </TabList>
        <div style="flex:1;">
          <TabPanel value="account">Manage your account details here.</TabPanel>
          <TabPanel value="security">Update your password and 2FA settings.</TabPanel>
          <TabPanel value="notifications">Choose what you want to be notified about.</TabPanel>
        </div>
      </Tabs>
    `,
  }),
}
