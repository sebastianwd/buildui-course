import { RadioGroup } from '@repo/ui/components/radio-group'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/_advanced-radix-ui/selector-group')({
  component: RouteComponent
})

const options = [
  { value: '1tb', label: '1TB SSD Storage', price: 0 },
  { value: '2tb', label: '2TB SSD Storage', price: 400 },
  { value: '4tb', label: '4TB SSD Storage', price: 1000 },
  { value: '8tb', label: '8TB SSD Storage', price: 2200 }
]

const toCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    signDisplay: 'never'
  }).format(value)
}

function RouteComponent() {
  const [selectedValue, setSelectedValue] = useState(options[0]?.value)
  const selectedOption = options.find((o) => o.value === selectedValue)

  return (
    <div className='mx-auto flex max-w-sm flex-col gap-4'>
      <p className='text-sm font-bold'>Notes: </p>
      <ul className='list-disc text-sm'>
        <li>
          Keyboard interactions are important. Something from &quot;The curse of React&quot;: when we create custom
          components we can easily end up ignoring core accessibility features.
        </li>
        <li>It&apos;s important to keep the state minimal and derive values from it.</li>
        <li>
          We can take advantage of <code>data-[state=checked]</code> to style the selected option. And avoid using state
          just to style.
        </li>
      </ul>
      <div className='p-4'>
        <p className='font-medium'>Storage</p>

        <form
          className='mt-4'
          action={(formData) => {
            alert(JSON.stringify(Object.fromEntries(formData)))
          }}
        >
          <RadioGroup.Root
            className='space-y-4'
            name='storage'
            required
            value={selectedValue}
            onValueChange={setSelectedValue}
          >
            {options.map((option) => (
              <RadioGroup.Item
                className='flex w-full rounded-lg border border-gray-500 p-4 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-sky-500 data-[state=checked]:border-sky-500 data-[state=checked]:ring-1 data-[state=checked]:ring-sky-500 data-[state=checked]:ring-inset'
                key={option.value}
                value={option.value}
              >
                <span className='font-semibold text-white'>{option.label}</span>

                {selectedOption && option.value !== selectedValue && (
                  <span className='ml-auto text-gray-400 tabular-nums'>
                    {option.price > selectedOption.price ? '+ ' : '- '}
                    {toCurrency(option.price - selectedOption.price)}
                  </span>
                )}
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>

          <div className='mt-8 text-right'>
            <button
              type='submit'
              className='rounded bg-blue-500 px-3 py-1 text-sm font-semibold text-white hover:bg-blue-400 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-blue-500'
            >
              Buy
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
