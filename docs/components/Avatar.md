# Avatar & AvatarGroup

**TR:** Kullanıcı görseli veya baş harfleri ile çevrimiçi durum göstergesi (`Avatar`) ve taşma sayacı destekli yığılmış grup (`AvatarGroup`).  
**EN:** User avatar supporting image or initials fallback with presence indicators (`Avatar`), plus stacked overflow groups (`AvatarGroup`).

```tsx
import { Avatar, AvatarGroup } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { Avatar, AvatarGroup } from 'truncgil-uxigl';

export function AvatarExample() {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Avatar name="Kerim Yılmaz" status="online" shape="squircle" size="md" />

      <AvatarGroup max={3} size="sm" shape="circle">
        <Avatar name="Ayşe Demir" tone="primary" />
        <Avatar name="Mehmet Kaya" tone="success" />
        <Avatar name="Elif Şahin" tone="warning" />
        <Avatar name="Can Öztürk" tone="info" />
      </AvatarGroup>
    </div>
  );
}
```

## Props

### `Avatar`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `src` | `string` | `undefined` | Profil görseli URL'si (hata durumunda baş harflere düşer) / Image URL with initials fallback |
| `alt` | `string` | `name` | Görsel için alternatif metin / Accessible `alt` text for the image |
| `name` | `string` | `undefined` | Baş harf üretimi ve erişilebilir ad kaynağı / Full name used for initials and accessible label |
| `status` | `'online' \| 'busy' \| 'away' \| 'offline'` | `undefined` | Canlı çevrimiçi durum noktası / Presence status indicator dot |
| `shape` | `'circle' \| 'squircle'` | `'squircle'` | Köşe geometrisi / Avatar shape geometry |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Boyut ölçeği / Size scale |
| `tone` | `SemanticTone` | `'primary'` | Baş harf arka plan renk tonu / Initials surface color tone |

### `AvatarGroup`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | Required | Grup içindeki `<Avatar />` öğeleri / Child `<Avatar />` elements |
| `max` | `number` | `undefined` | Gösterilecek maksimum avatar sayısı (kalanlar `+N` olarak gösterilir) / Max visible avatars before `+N` overflow badge |
| `size` / `shape` | `ComponentSize` / `'circle' \| 'squircle'` | `'md'` / `'circle'` | Grup içi avatar boyutu ve şekli / Shared avatar size and shape |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `src` verildiğinde anlamlı bir `alt` veya `name` prop'u geçin / Always pass `alt` or `name` when rendering an image avatar.
- **TR / EN:** `AvatarGroup` içindeki `max` sınırı aşıldığında kalan üye sayısı erişilebilir `+N` göstergesiyle sunulur / Overflowing avatars collapse cleanly into a `+N` counter badge.
