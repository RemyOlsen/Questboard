import Column from "../styles/layout/Column";

interface QuestFormFieldProps {
  values: {
    title: string;
    description: string;
    xpReward: number;
  };

  onChange: (values: QuestFormFieldProps["values"]) => void;
  disabled?: boolean;
}

export function QuestFormFields({
  values,
  onChange,
  disabled = false,
}: QuestFormFieldProps) {
  return (
    <>
      <label>
        Title:
        <input
          type='text'
          value={values.title}
          onChange={(event) =>
            onChange({
              ...values,
              title: event.target.value,
            })
          }
          disabled={disabled}
          required
        />
      </label>

      <br />
      <label>
        Description:
        <textarea
          value={values.description}
          onChange={(event) =>
            onChange({
              ...values,
              description: event.target.value,
            })
          }
          disabled={disabled}
        />
      </label>

      <br />

      <label>
        XP Reward:
        <input
          type='number'
          value={values.xpReward}
          onChange={(event) =>
            onChange({
              ...values,
              xpReward: Number(event.target.value),
            })
          }
          disabled={disabled}
          min={1}
          required
        />
      </label>
    </>
  );
}
