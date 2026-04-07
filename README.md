# TodoApp

Aplikasi manajemen tugas (todo list) sederhana berbasis HTML, CSS, dan JavaScript vanilla.

## Fitur

- Tambah todo baru via klik tombol atau tekan **Enter**
- Hapus todo
- Tandai todo sebagai selesai / belum selesai
- Filter todo: **Semua**, **Aktif**, **Selesai**
- Statistik real-time (total, selesai, aktif)
- Empty state saat tidak ada todo

## Cara Menjalankan

Tidak perlu instalasi. Cukup buka `index.html` langsung di browser:

```bash
# Atau gunakan live server (VS Code / Node)
npx live-server .
```

## Struktur File

```
todoList/
├── index.html   # Struktur HTML
├── style.css    # Styling
└── app.js       # Logika aplikasi (state management)
```

## Arsitektur

Aplikasi menggunakan pola **unidirectional data flow** sederhana:

```
Event → state function (pure) → state baru → render(state)
```

- **State** disimpan dalam satu objek (`state`)
- Semua fungsi state (`addTodo`, `toggleTodo`, dst.) adalah **pure functions** — tidak mengubah state langsung, selalu mengembalikan state baru
- `render(state)` adalah satu-satunya fungsi yang menyentuh DOM

### Fungsi State

| Fungsi                           | Deskripsi                                         |
| -------------------------------- | ------------------------------------------------- |
| `addTodo(state, text)`           | Menambah todo baru (teks kosong/spasi diabaikan)  |
| `toggleTodo(state, id)`          | Toggle status selesai/aktif                       |
| `deleteTodo(state, id)`          | Menghapus todo berdasarkan id                     |
| `setFilter(state, filter)`       | Mengubah filter aktif (`all` / `active` / `done`) |
| `getVisibleTodos(todos, filter)` | Mengembalikan daftar todo sesuai filter           |

## Teknologi

- HTML5
- CSS3 (animasi, Grid/Flexbox)
- JavaScript ES6+ (spread operator, arrow functions, template literals)
