# Alert

**TR:** Bilgilendirme, başarı, uyarı ve hata durumları için satır içi durum şeridi; opsiyonel kapatma (`dismissible`) ve eylem slotu içerir.  
**EN:** Inline status banner for informational, success, warning, and error feedback with optional dismissal (`dismissible`) and action slot.

```tsx
import { Alert } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { Alert, Button } from 'truncgil-uxigl';

export function AlertExample() {
  return (
    <Alert
      tone="warning"
      variant="glass"
      title="Planlı Bakım / Scheduled Maintenance"
      description="Pazar 02:00 UTC tarihinde 10 dakikalık kesinti bekleniyor."
      action={<Button size="xs" variant="tonal">Detaylar / Details</Button>}
      dismissible
      onDismiss={() => console.log('Dismissed')}
    />
  );
}
```

## Props

| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `title` | `ReactNode` | Required | Uyarı başlığı / Primary alert heading |
| `description` | `ReactNode` | `undefined` | İkincil açıklama metni / Secondary descriptive body |
| `tone` | `ToastTone` (`'info' \| 'success' \| 'warning' \| 'danger' \| 'neutral'`) | `'info'` | Anlamsal renk ve varsayılan ikon tonu / Semantic color and default icon tone |
| `variant` | `'tonal' \| 'outlined' \| 'filled' \| 'glass'` | `'tonal'` | Yüzey materyal stili / Surface material variant |
| `icon` | `ReactNode` | `undefined` | Varsayılan ton ikonunu geçersiz kılar / Overrides the default tone icon |
| `action` | `ReactNode` | `undefined` | Sağ tarafta ek eylem düğmesi slotu / Optional trailing action slot |
| `dismissible` | `boolean` | `false` | Kapatma (`×`) düğmesini gösterir / Shows dismiss (`×`) button |
| `onDismiss` | `() => void` | `undefined` | Kapatma düğmesine basıldığında çağrılır / Callback invoked when dismissed |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `role="alert"` / durum semantiği ekran okuyuculara acil geri bildirimleri bildirir / Communicates important inline status messages to assistive technologies.
- **TR / EN:** `dismissible` kullanıldığında kapatma düğmesi klavye odaklanabilir ve erişilebilir etikete sahiptir / The dismiss button is keyboard-focusable with an accessible label.
