import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ColumnMappingModal from '../ColumnMappingModal.vue'
import type { APIImportField } from '../../types.js'

const fields: APIImportField[] = [
  {
    field: 'name',
    label: 'Name',
    required: false,
    type: 'string',
    aliases: [],
    group: null,
    group_label: null,
    group_index: null,
    group_field: null,
  },
]

function mountModal(detectedHeaders: string[]) {
  return mount(ColumnMappingModal, {
    props: { show: true, importId: 1, detectedHeaders, mappings: [], fields },
  })
}

function startButton(wrapper: ReturnType<typeof mountModal>) {
  const button = wrapper.findAll('button').find((b) => b.text().includes('Start import'))
  if (!button) throw new Error('No start button')
  return button
}

describe('ColumnMappingModal without file headers', () => {
  it('says no headers were found instead of claiming every column is mapped', () => {
    const wrapper = mountModal(['', ''])

    expect(wrapper.find('[data-testid="no-file-headers"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="no-headers-footer"]').exists()).toBe(true)
    expect(wrapper.text()).not.toContain('Every column in the file is mapped.')
  })

  it('keeps the import closed even when no field is required', () => {
    const wrapper = mountModal([])

    expect(startButton(wrapper).attributes('disabled')).toBeDefined()
  })

  it('keeps the old behaviour once the file has headers', () => {
    const wrapper = mountModal(['Name'])

    expect(wrapper.find('[data-testid="no-file-headers"]').exists()).toBe(false)
    expect(startButton(wrapper).attributes('disabled')).toBeUndefined()
  })
})
