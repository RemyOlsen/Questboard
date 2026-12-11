interface QuestFormFieldProps {
  title: string;
  description: string;
  xpReward: number;

  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onXpRewardChange: (value: number) => void;

  disabled?: boolean;
}

export function QuestFormFields({
  title,
  description,
  xpReward,
  onTitleChange,
  onDescriptionChange,
  onXpRewardChange,
  disabled = false,
}: QuestFormFieldProps) {
  return (
    <>
      <label>
        Title:
        <input
          type='text'
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          disabled={disabled}
          required
        />
      </label>

      <br />
      <label>
        Description:
        <textarea
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
          disabled={disabled}
        />
      </label>

      <br />

      <label>
        XP Reward:
        <input
          type='number'
          value={xpReward}
          onChange={(event) => onXpRewardChange(Number(event.target.value))}
          disabled={disabled}
          min={1}
          required
        />
      </label>
    </>
  );
}
