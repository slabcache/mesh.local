import { css } from 'goober';
import { theme } from '@providers/theme.ts';
import { Text } from '@shared/components/Text.tsx';

type InputMessage = {
  text: string;
  color?: string;
};

type InputProps = {
  value: string;
  on_input: (event: Event) => void;
  label?: string;
  prefix?: string;
  type?: HTMLInputElement['type'];
  message?: InputMessage;
  disabled?: boolean;
  classes?: string;
};

export const Input = ({
  value,
  on_input,
  label,
  prefix,
  type,
  message,
  disabled = false,
  classes: custom_classes,
}: InputProps) => {
  const root_class = [classes.input_section, custom_classes].filter(Boolean)
    .join(' ');
  const input_class = [
    classes.input_field,
    disabled ? classes.input_field_disabled : '',
  ].filter(Boolean).join(' ');

  return (
    <div class={root_class}>
      {label && <Text size={300} classes={classes.input_text}>{label}</Text>}
      <div class={classes.input_row}>
        {prefix && <Text size={300} classes={classes.input_text}>{prefix}
        </Text>}
        <div class={classes.input_field_wrap}>
          <input
            class={input_class}
            type={type}
            style={{ borderColor: message?.text ? message.color : undefined }}
            value={value}
            disabled={disabled}
            onInput={on_input}
          >
          </input>

          <div class={classes.inline_status_slot}>
            {message?.text && (
              <div
                key={message.text}
                class={classes.inline_status_text}
                style={{ color: message.color }}
              >
                {message.text}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const classes = {
  input_section: css`
    display: flex;
    flex-direction: column;
    gap: 4px;

    &:focus-within span {
      color: ${theme.colors.text_primary};
    }
  `,
  input_row: css`
    display: flex;
    flex-direction: row;
    gap: 8px;
  `,
  input_field_wrap: css`
    position: relative;
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
  `,
  input_text: css`
    color: ${theme.colors.text_tertiary};
    margin-top: 4px;
    transition: 150ms;
  `,
  input_field: css`
    width: 100%;
    background: none;
    border: 1px solid ${theme.colors.border_tertiary};
    padding: 4px 124px 4px 12px;
    outline: none;
    cursor: block;
    font: inherit;
    caret-shape: block;
    caret-color: ${theme.colors.text_primary};
    color: ${theme.colors.text_primary};
    transition: border-color 150ms ease;
  `,
  input_field_disabled: css`
    opacity: 0.6;
    cursor: not-allowed;
  `,
  inline_status_slot: css`
    position: absolute;
    right: 12px;
    overflow: hidden;
    pointer-events: none;
  `,
  inline_status_text: css`
    font-size: 12px;
    line-height: 1;
    white-space: nowrap;
    letter-spacing: 0;
    animation: fade_in 180ms ease;

    @keyframes fade_in {
      from {
        opacity: 0;
        transform: translateX(3px);
      }

      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
  `,
};
