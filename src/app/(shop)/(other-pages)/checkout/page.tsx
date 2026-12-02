import { FieldError } from '@/components/demo-form'
import { Divider } from '@/components/divider'
import { Description, Field, Fieldset, Label } from '@/components/fieldset'
import { Heading } from '@/components/heading'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import { openGraphFor } from '@/metadata'
import type { Metadata } from 'next'
import { CheckoutForm, CheckoutSummary } from './checkout-form'
import DeliveryRadio from './delivery-radio'

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Enter your delivery details and send your order to us on WhatsApp.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/checkout' },
  openGraph: openGraphFor('/checkout'),
}

const NIGERIAN_STATES = [
  'Lagos', 'Abuja (FCT)', 'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano',
  'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau',
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'Outside Nigeria',
]

export default function Page() {
  return (
    <div className="container">
      <div className="mx-auto max-w-7xl pt-16 pb-24">
        <h1 className="sr-only">Checkout</h1>

        <CheckoutForm className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16 2xl:gap-x-20">
          <div>
            {/* Contact */}
            <div>
              <Heading fontSize="text-2xl text-zinc-950" level={3}>
                <span data-slot="italic">Contact</span> information
              </Heading>
              <div className="mt-10 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                <Field>
                  <Label>First name</Label>
                  <Input type="text" name="first-name" autoComplete="given-name" required />
                  <FieldError name="first-name" />
                </Field>
                <Field>
                  <Label>Last name</Label>
                  <Input type="text" name="last-name" autoComplete="family-name" required />
                  <FieldError name="last-name" />
                </Field>
                <Field className="sm:col-span-2">
                  <Label>Phone / WhatsApp number</Label>
                  <Input type="tel" name="phone" autoComplete="tel" placeholder="080..." required />
                  <FieldError name="phone" />
                </Field>
                <Field className="sm:col-span-2">
                  <Label>Email address (optional)</Label>
                  <Input type="email" name="email" autoComplete="email" />
                  <FieldError name="email" />
                </Field>
              </div>
            </div>

            {/* Shipping */}
            <div className="mt-10 border-t border-zinc-200 pt-10">
              <Heading fontSize="text-2xl text-zinc-950" level={3}>
                <span data-slot="italic">Delivery</span> address
              </Heading>
              <div className="mt-10 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                <Field className="sm:col-span-2">
                  <Label>Street address</Label>
                  <Input type="text" name="address" autoComplete="street-address" required />
                  <FieldError name="address" />
                </Field>
                <Field>
                  <Label>City / Town</Label>
                  <Input type="text" name="city" autoComplete="address-level2" required />
                  <FieldError name="city" />
                </Field>
                <Field>
                  <Label>State</Label>
                  <Select name="region" defaultValue="Lagos">
                    {NIGERIAN_STATES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </Select>
                </Field>
                <Field className="sm:col-span-2">
                  <Label>Country</Label>
                  <Input type="text" name="country" defaultValue="Nigeria" autoComplete="country-name" />
                </Field>
                <Field className="sm:col-span-2">
                  <Label>Order note (optional)</Label>
                  <Textarea name="note" rows={3} />
                  <Description>Custom length, preferred delivery time, or anything else we should know.</Description>
                </Field>
              </div>
            </div>

            {/* Delivery */}
            <div className="mt-10 border-t border-zinc-200 pt-10">
              <Fieldset>
                <Heading fontSize="text-2xl text-zinc-950" level={3}>
                  <span data-slot="italic">Delivery</span> method
                </Heading>
                <DeliveryRadio />
              </Fieldset>
            </div>

            {/* Payment */}
            <div className="mt-10 border-t border-zinc-200 pt-10">
              <Heading fontSize="text-2xl text-zinc-950" level={3}>
                <span data-slot="italic">Payment</span>
              </Heading>
              <p className="mt-4 text-sm/6 text-zinc-600">
                Payment is by bank transfer. Once you send your order on WhatsApp, we’ll confirm availability and the
                delivery fee, then share our account details. Your order is processed as soon as payment is confirmed.
              </p>
            </div>
          </div>

          {/* Order summary */}
          <div className="mt-10 lg:mt-0">
            <Heading fontSize="text-2xl text-zinc-950" level={3}>
              <span data-slot="italic">Order</span> summary
            </Heading>
            <div className="mt-5 rounded-lg border border-zinc-200 bg-white">
              <h3 className="sr-only">Items in your bag</h3>
              <CheckoutSummary />
            </div>
          </div>
        </CheckoutForm>
      </div>

      <Divider />
    </div>
  )
}
