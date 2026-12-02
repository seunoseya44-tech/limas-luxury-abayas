'use client'

import { brand, whatsappLink } from '@/brand'
import { Button } from '@/components/button'
import { DemoForm, FieldError } from '@/components/demo-form'
import { Description, Field, Label } from '@/components/fieldset'
import { Input } from '@/components/input'
import { Textarea } from '@/components/textarea'

const text = (data: FormData, name: string) => String(data.get(name) ?? '').trim()

/** Sends the message to the shop's WhatsApp — no server needed. */
export function ContactForm() {
  const send = (data: FormData) => {
    const message = [
      `Hello ${brand.name},`,
      '',
      text(data, 'message'),
      '',
      `— ${text(data, 'name')}${text(data, 'phone') ? ` (${text(data, 'phone')})` : ''}`,
    ].join('\n')
    window.open(whatsappLink(message), '_blank', 'noopener')
  }

  return (
    <DemoForm
      success="WhatsApp opened with your message — tap send and we’ll reply shortly."
      resetOnSuccess
      onValid={send}
      className="flex w-full max-w-sm flex-col gap-5"
    >
      <Field>
        <Label>Your name</Label>
        <Input type="text" name="name" autoComplete="name" required />
        <FieldError name="name" />
      </Field>
      <Field>
        <Label>Phone (optional)</Label>
        <Input type="tel" name="phone" autoComplete="tel" />
      </Field>
      <Field>
        <Label>Message</Label>
        <Textarea placeholder="Ask about sizes, colours, custom orders…" name="message" required />
        <FieldError name="message" />
        <Description>Your message opens in WhatsApp, ready to send.</Description>
      </Field>
      <div className="pt-5">
        <Button type="submit" className="w-full">
          Send on WhatsApp
        </Button>
      </div>
    </DemoForm>
  )
}
