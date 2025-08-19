import time
import os
import sys

# Fungsi untuk cetak teks dengan efek "mengetik"
def type_line(line, delay=0.05):
    for char in line:
        sys.stdout.write(char)
        sys.stdout.flush()
        time.sleep(delay)
    print()

# Lirik lagu (tanpa waktu asli, hanya simulasi)
lyrics = [
    "Transport, motorways, and tramlines",
    "Starting and then stopping",
    "Taking off and landing",
    "The emptiest of feelings, disappointed people",
    "Clinging onto bottles",
    "When it comes, it's so, so disappointing",
    "",
    "Let down and hanging around",
    "Crushed like a bug in the ground",
    "Let down and hanging around",
    "",
    "Shell smashed, juices flowing",
    "Wings twitch, legs are going",
    "Don't get sentimental",
    "It always ends up drivel",
    "One day, I am gonna grow wings",
    "A chemical reaction",
    "Hysterical and useless",
    "Hysterical and",
    "",
    "Let down and hanging around",
    "Crushed like a bug in the ground",
    "Let down and hanging around",
    "",
    "Let down again",
    "Let down again",
    "Let down again",
    "",
    "You know, you know where you are with",
    "You know where you are with",
    "Floor collapses, floating",
    "Bouncing back and",
    "One day, I am gonna grow wings",
    "A chemical reaction (you know where you are)",
    "Hysterical and useless (you know where you are)",
    "Hysterical and (you know where you are)",
    "",
    "Let down and hanging around",
    "Crushed like a bug in the ground",
    "Let down and hanging around"
]

# Simulasi tampil lirik
for line in lyrics:
    type_line(line, delay=0.03)  # efek ketik
    time.sleep(1.5)              # jeda antar baris biar terasa kayak ada musik
