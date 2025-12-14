import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import * as z from "zod";
import { useForm } from "@tanstack/react-form";

import { createFileRoute } from "@tanstack/react-router";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Popover } from "@/components/ui/popover";
import { Combobox } from "@/components/ui/combobox";
import { useState } from "react";
import { useAtomValue } from "jotai";
import { presetFileMetadatasAtom } from "@/atoms/appState";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

const formSchema = z.object({
  preset: z.string().min(1, "프리셋을 선택해주세요"),
  volume: z.number().min(0).max(100).or(z.null()),
  spatialSound: z
    .enum([
      "off",
      "DTS Headphone:X",
      "Windows Sonic",
      "Dolby Atmos for Headphones",
    ])
    .nullable(),
  shortcutName: z.string().min(1, "바로 가기 이름을 입력해주세요"),
});

type formSchemaType = z.infer<typeof formSchema>;

const createDefaultValues = (): formSchemaType => ({
  preset: "",
  volume: null,
  spatialSound: null,
  shortcutName: "",
});

function RouteComponent() {
  const presetFileMetadatas = useAtomValue(presetFileMetadatasAtom);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  const form = useForm({
    defaultValues: createDefaultValues(),
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async (values) => {
      console.log(values);
    },
  });

  return (
    <div className="h-full w-full p-5">
      <form
        className="flex flex-col items-center"
        id="shortcut-maker-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <Card className="w-full">
            <CardHeader>
              <CardTitle>바로 가기 옵션</CardTitle>
              <CardDescription>
                만들어질 바로 가기를 클릭했을 때 설정할 옵션들을 선택하세요
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form.Field
                name="preset"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel>프리셋 선택</FieldLabel>
                      <Combobox
                        options={presetFileMetadatas.map((p) => ({
                          value: p.filePath,
                          label: p.fileName,
                        }))}
                      />
                    </Field>
                  );
                }}
              />
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <CardTitle>바로 가기 옵션</CardTitle>
            </CardHeader>
          </Card>
        </FieldGroup>
      </form>
    </div>
  );
}
