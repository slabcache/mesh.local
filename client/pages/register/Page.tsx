import { Text } from '@shared/components/Text.tsx';
import { Input } from '@shared/components/Input.tsx';
import { Divider } from '@shared/components/Divider.tsx';
import { Button } from '@shared/components/Button.tsx';

import { register } from '@client/api/register.ts';
import { css } from 'goober';
import { theme } from '@providers/theme.ts';

import {
  use_state,
  validate_confirm_password,
  validate_password,
  validate_username,
  type ValidationResult,
} from '@shared/utils.ts';

type FieldStatus = ValidationResult;

const EMPTY_FIELD_STATUS: FieldStatus = {
  valid: false,
  message: '',
  color: '',
  server_message: '',
};

export const Page = () => {
  const [handle, set_handle] = use_state<string>('');
  const [password, set_password] = use_state<string>('');
  const [confirm_password, set_confirm_password] = use_state<string>('');
  const [handle_status, set_handle_status] = use_state<FieldStatus>(
    EMPTY_FIELD_STATUS,
  );
  const [password_status, set_password_status] = use_state<FieldStatus>(
    EMPTY_FIELD_STATUS,
  );
  const [confirm_password_status, set_confirm_password_status] = use_state<
    FieldStatus
  >(EMPTY_FIELD_STATUS);
  const [submitting, set_submitting] = use_state(false);
  const [server_error, set_server_error] = use_state('');

  const on_handle_input = (event: Event) => {
    const next_handle = (event.currentTarget as HTMLInputElement).value;

    set_handle(next_handle);
    set_handle_status(validate_username(next_handle));
  };

  const on_password_input = (event: Event) => {
    const next_password = (event.currentTarget as HTMLInputElement).value;

    set_password(next_password);
    set_password_status(validate_password(next_password));
    set_confirm_password_status(
      validate_confirm_password(next_password, confirm_password),
    );
  };

  const on_confirm_password_input = (event: Event) => {
    const next_confirm_password =
      (event.currentTarget as HTMLInputElement).value;

    set_confirm_password(next_confirm_password);
    set_confirm_password_status(
      validate_confirm_password(password, next_confirm_password),
    );
  };

  const is_handle_valid = handle_status.valid;
  const is_password_valid = password.length > 0 &&
    confirm_password.length > 0 &&
    password_status.valid &&
    confirm_password_status.valid;
  const is_form_valid = is_handle_valid && is_password_valid;

  const on_submit = async () => {
    if (!is_form_valid || submitting) return;

    set_submitting(true);
    set_server_error('');

    const result = await register(handle, password);

    set_submitting(false);

    if (!result.ok) {
      set_server_error(result.error);
      return;
    }
  };

  return (
    <div class={classes.page_content}>
      <div class={classes.login_window}>
        <div class={classes.login_window_title}>
          <Text size={300}>mesh.local</Text>
          <Text size={200} classes={classes.title_subtext}>
            // terminal messaging platform
          </Text>
        </div>

        <div class={classes.login_window_header}>
          <Divider width={14} />
          <Text size={300} classes={classes.header_text}>REGISTER</Text>
        </div>

        <Input
          label='HANDLE'
          prefix='@'
          value={handle}
          on_input={on_handle_input}
          message={handle_status.message
            ? { text: handle_status.message, color: handle_status.color }
            : undefined}
        />
        <Divider />

        <Input
          label='PASSWORD'
          prefix='>'
          type='password'
          value={password}
          on_input={on_password_input}
          message={password_status.message
            ? { text: password_status.message, color: password_status.color }
            : undefined}
        />

        <Input
          label='CONFIRM PASSWORD'
          prefix='>'
          type='password'
          value={confirm_password}
          on_input={on_confirm_password_input}
          message={confirm_password_status.message
            ? {
              text: confirm_password_status.message,
              color: confirm_password_status.color,
            }
            : undefined}
        />
        <Divider />

        <div class={classes.server_error_slot}>
          <Text
            size={200}
            classes={`${classes.server_error} ${
              server_error
                ? classes.server_error_visible
                : classes.server_error_hidden
            }`}
          >
            {server_error || 'error placeholder'}
          </Text>
        </div>

        <Button
          type='submit'
          disabled={!is_form_valid || submitting}
          on_click={on_submit}
        >
          {submitting ? 'REGISTERING...' : 'CONTINUE'}
        </Button>

        <div class={classes.redirect_row}>
          <Text size={200} classes={classes.redirect_item}>login</Text>
        </div>
      </div>
    </div>
  );
};

const classes = {
  page_content: css`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    font-family:
      ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
      "Courier New", monospace;
    background: ${theme.colors.background_app};
    color: ${theme.colors.text_primary};
    align-items: center;
    justify-content: center;
  `,
  login_window: css`
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-width: 312px;
  `,
  login_window_title: css`
    display: flex;
    flex-direction: column;
  `,
  title_subtext: css`
    color: ${theme.colors.text_tertiary};
  `,
  login_window_header: css`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
  `,
  header_text: css`
    color: ${theme.colors.text_tertiary};
  `,
  redirect_row: css`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  `,
  redirect_item: css`
    color: ${theme.colors.text_muted};
    transition: 150ms;

    &:hover {
      color: ${theme.colors.text_secondary};
    }
  `,
  server_error: css`
    color: ${theme.colors.text_warning};
  `,
  server_error_visible: css`
    animation: server_error_fade_in 180ms ease;

    @keyframes server_error_fade_in {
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
  server_error_slot: css`
    min-height: 16px;
    display: flex;
    align-items: center;
  `,
  server_error_hidden: css`
    visibility: hidden;
  `,
};
