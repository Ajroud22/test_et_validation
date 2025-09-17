import { useFormContext } from "react-hook-form"
import { useTranslation } from "react-i18next"

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"

import InputLabel from "../input-label"
import { TextAreaInputProps } from "./text-area-input.type"

export default function TextAreaInput({ config }: TextAreaInputProps) {
  const { control } = useFormContext()
  const { t } = useTranslation()

  const {
    name,
    label,
    placeholder,
    description,
    defaultValue,
    disabled,
    isRequired,
  } = config
  return (
    <FormField
      control={control}
      name={name}
      defaultValue={defaultValue}
      render={({ field }) => (
        <FormItem>
          <InputLabel
            label={label}
            description={description}
            isRequired={isRequired}
          />
          <FormControl>
            <Textarea
              name={field.name}
              placeholder={t(placeholder)}
              value={field.value}
              disabled={disabled}
              onChange={field.onChange}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
