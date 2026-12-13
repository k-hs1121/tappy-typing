const dict=Object.fromEntries(`practice|문장 연습|Practice|练习|練習
saved|저장 문장|Saved|收藏|保存
history|학습 기록|History|学习记录|学習履歴
classic|주제별|Topics|按主题|テーマ別
level|레벨별|Levels|按等级|レベル別
sent|문장|Sentences|句子|文章
word|단어·표현|Vocabulary|词汇|単語・表現
topic0|일상 회화|Daily life|日常会话|日常会話
topic1|카페에서|At a cafe|在咖啡馆|カフェで
topic2|여행 회화|Travel|旅行会话|旅行会話
l0|첫걸음|Beginner|入门|入門
l1|기초|Elementary|基础|初級
l2|중급|Intermediate|中级|中級
l3|중상급|Upper intermediate|中高级|中上級
l4|고급|Advanced|高级|上級
l5|최상급|Proficient|精通|最上級
language|언어 선택|Languages|语言设置|言語設定
from|안내 및 해석|Interface & translation|界面与翻译|表示・翻訳
to|학습 언어|Study language|学习语言|学習言語
apply|적용|Apply|确定|適用
mode|연습 방법|Practice mode|练习模式|練習方法
m0|따라 쓰기|Copy|跟打|書き写し
m1|듣고 쓰기|Dictation|听写|聞き取り
m2|보고 쓰기|Translate|翻译|翻訳
d0|예문을 보며 입력해요.|Type what you see.|照着例句输入。|例文を見て入力します。
d1|소리를 듣고 받아 적어요.|Type what you hear.|听录音并输入。|聞いた通りに入力します。
d2|번역을 보고 원문을 떠올려요.|Recall the example from its translation.|根据译文回忆原文。|訳を見て原文を思い出します。
listen|듣기|Listen|听音|聞く
detail|문장 분석|Breakdown|句子分析|文の分析
vocab|핵심 표현|Key phrase|重点词汇|重要表現
example|예문|Example|例句|例文
hide|접기|Collapse|收起|閉じる
again|다시 쓰기|Retry|重写|もう一度
back|이전|Previous|上一题|前へ
next|다음|Next|下一题|次へ
close|닫기|Close|关闭|閉じる
settings|설정|Settings|设置|設定
show|정답 보기|Show answer|显示答案|答えを見る
cover|정답 가리기|Hide answer|隐藏答案|答えを隠す
save|저장|Save|收藏|保存
unsave|저장 해제|Unsave|取消收藏|保存を解除
typing|타자음|Key sounds|按键音|打鍵音
auto|완성 후 자동 듣기|Listen after completion|完成后播放|完成後に再生
keyboard|화면 키보드|On-screen keys|屏幕键盘|画面キーボード
rate|재생 속도|Playback speed|播放速度|再生速度
on|켜짐|On|开|オン
off|꺼짐|Off|关|オフ
prompt|듣고 입력해 보세요|Type what you hear|听录音并输入|聞いて入力しましょう
success|잘했어요! 완성했어요.|Great work!|完成得真棒！|よくできました！
space|띄어쓰기를 입력해 주세요.|Enter a space.|请输入空格。|スペースを入力してください。
wrong|다시 입력해 보세요.|Try that character again.|请重新输入。|もう一度入力してください。
finish|먼저 끝까지 입력해 주세요.|Finish typing first.|请先完成输入。|最後まで入力してください。
noaudio|기기에서 이 언어의 음성을 사용할 수 없어요. 눈 아이콘으로 정답을 확인하세요.|No local voice. Use the eye icon to see the answer.|设备没有此语言的语音。请点眼睛查看答案。|端末の音声がありません。目のアイコンで答えを確認してください。
empty|책갈피를 눌러 저장해 보세요.|Tap the bookmark to save an item.|点击书签即可收藏。|ブックマークで保存できます。
completed|완료|Completed|已完成|完了
today|오늘|Today|今天|今日
errors|오타|Errors|错误|ミス
result|연습 결과|Results|练习结果|練習結果
choose|주제 선택|Choose a topic|选择主题|テーマを選択
select|레벨 선택|Choose a level|选择等级|レベルを選択
guide|CEFR 참고 난이도 · 레벨마다 문장 8개와 핵심 표현 8개|CEFR-inspired · 8 sentences and 8 phrases per level|参考 CEFR · 每级 8 个句子和 8 个短语|CEFR 参考 · 各レベルに例文と表現が各8つ
type|여기에 입력하세요|Type here|在此输入|ここに入力
hint|표시된 예문의 띄어쓰기와 문장 부호까지 입력해 주세요.|Include spaces and punctuation as shown.|请按例句输入空格和标点。|空白や句読点も例文通りに入力してください。
mix|순서 바꾸기|Swap|交换|入れ替え
start|처음부터|Start over|重新开始|最初から`.split('\n').map(line=>{const [k,...v]=line.split('|');return [k,v]}));
const t=k=>dict[k][langs.indexOf(state.ui)];
