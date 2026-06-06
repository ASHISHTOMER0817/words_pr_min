use rdev::{listen, Event, EventType, Key};

fn main() {
    listen(|event: Event| {
        if let EventType::KeyPress(key) = event.event_type {
            let valid = matches!(key,
                Key::KeyA | Key::KeyB | Key::KeyC | Key::KeyD | Key::KeyE |
                Key::KeyF | Key::KeyG | Key::KeyH | Key::KeyI | Key::KeyJ |
                Key::KeyK | Key::KeyL | Key::KeyM | Key::KeyN | Key::KeyO |
                Key::KeyP | Key::KeyQ | Key::KeyR | Key::KeyS | Key::KeyT |
                Key::KeyU | Key::KeyV | Key::KeyW | Key::KeyX | Key::KeyY |
                Key::KeyZ |
                Key::Num0 | Key::Num1 | Key::Num2 | Key::Num3 | Key::Num4 |
                Key::Num5 | Key::Num6 | Key::Num7 | Key::Num8 | Key::Num9 |
                Key::Space | Key::Comma | Key::Dot | Key::SemiColon |
                Key::Quote | Key::LeftBracket | Key::RightBracket |
                Key::Slash | Key::BackSlash | Key::Minus | Key::Equal
            );

            if valid {
                println!("k");
                use std::io::Write;
                std::io::stdout().flush().unwrap();
            }
        }
    }).unwrap();
}