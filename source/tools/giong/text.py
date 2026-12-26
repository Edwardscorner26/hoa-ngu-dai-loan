"""Chu + cach doc -> van ban cho BreezyVoice. Chi ghi chu am cho chu hiem hoac doc khac cach thuong gap (theo quy tac cua kho BreezyVoice).
一 va 不 de tron: mo hinh hoc tu tieng noi that nen tu bien dieu."""
import sys, os
from duong import *
sys.path.insert(0, os.path.join(G,'src','BreezyVoice-main'))
from utils.word_utils import word_to_dataset_frequency as F, char2phn as P, always_augment_chars as AL
SAME = {'jiàng':'醬','niàng':'釀','biào':'鰾','zào':'造'}
PLAIN = set('一不欸齁咧囉掰蛤啦喔耶嘛啊吧呢嗎')
def build(T, force=False):
    o = ''
    for t in T:
        if 't' in t: o += t['t'].replace('……', '，').replace('…', '，').replace('、', '，'); continue
        if 'z' in t: # chu bi nuot: doc theo am dinh
            for s, zy in zip(t['py'].split(' '), t['zy']): o += (SAME.get(s) or t['z'][0]) + f'[:{zy}]'
            continue
        c, zy = t['c'], t['zy']
        if not zy: o += c; continue
        if force and c not in PLAIN: o += c + f'[:{zy}]'
        elif c in PLAIN: o += c
        elif c not in P or F[c] < 500: o += c + f'[:{zy}]'
        elif len(P[c]) >= 2 and zy != P[c][0] and not zy.endswith('5'): o += c + f'[:{zy}]'
        else: o += c
    return o
def syl(T): # so am tiet that su doc ra
    n = 0
    for t in T:
        if 'z' in t: n += len(t['zy'])
        elif 'c' in t: n += 1
        else: n += sum(max(1, len(w) // 3) for w in t['t'].replace('.', ' ').split() if any(x.isalpha() for x in w)) + sum(x.isdigit() for x in t['t'])
    return n
