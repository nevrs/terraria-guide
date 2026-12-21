# images/ — ページに入れる画像

10枚とも置いてある。ページは `images/<ファイル名>.png` を読む。ファイルが無いときは、点線の枠
「ここにスクリーンショット: …」が出る。差し替えるときは、同じ名前で置く。

幅は 1000px 以下に縮小済み。`s1-hud` と `s1-chop-tree` は、下の黒い部分を切り落としてある。

出典（index.html の「画像の出典」にも載せてある。別のエージェントが探して、取得できることを確認した URL）:

| ファイル名 | 写っているもの | 出典ページ |
|---|---|---|
| s1-create-character.png | キャラクター作成の画面 | https://holdtoreset.com/how-to-start-journey-mode-in-terraria-1-4/ |
| s1-hud.png | ゲーム開始直後の画面 | https://steamcommunity.com/sharedfiles/filedetails/?id=1364866468 |
| s1-chop-tree.png | 木を切っている場面 | https://steamcommunity.com/sharedfiles/filedetails/?id=1095945153 |
| s1-crafting.png | クラフトの画面 | https://scalacube.com/blog/terraria/how-to-craft-in-terraria |
| s2-house.png | 大きな家の外観 | https://www.curseforge.com/terraria/maps/untouched-pre-hardmode-world-with-pylon-system-set |
| s2-housing-menu.png | ハウジングのメニューの家のマーク（「?」ボタンまでは写っていない） | https://allthings.how/terraria-how-to-assign-npc-rooms-and-move-villagers/ |
| s3-cave.png | 洞窟の中 | https://steamcommunity.com/sharedfiles/filedetails/?l=japanese&id=241438204 |
| s3-chest.png | 開いた金の宝箱（空） | 不明 |
| s4-eoc.png | クトゥルフのめだまとの戦闘 | https://steamcommunity.com/sharedfiles/filedetails/?l=spanish&id=2583837895 |
| s5-wof.png | 肉の壁との戦闘 | https://steamcommunity.com/sharedfiles/filedetails/?l=spanish&id=2583837895 |

取得の経緯: Terraria Wiki の画像は自動取得が 403 で弾かれたため、アクセス制限は迂回せずに、
wiki 以外の出典から、内容の合う画像の直接 URL を探してもらった。その URL から、通常の方法（curl）で取得した。
