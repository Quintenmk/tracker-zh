import { t } from "./i18n.js";

const instructions = [
  ["pec-fly", "Pec fly machine", "坐好，将把手调到胸口高度。肘部保持微弯，双臂向中间夹紧，再慢慢打开。"],
  ["incline-press", "Incline dumbbell press", "躺在上斜训练凳上，将哑铃下放到上胸两侧，再向上推起。"],
  ["chest", "Flat bench", "平躺在训练凳上，双脚踩稳。将杠铃下放到胸部偏下的位置，再向上推起。"],
  ["chest-press", "Machine chest press", "调整座椅，使把手与胸口齐平。向前推出把手，再缓慢收回。"],
  ["shoulder-press", "Seated dumbbell shoulder press", "坐直，将哑铃从肩部高度推至头顶上方，再下放到肩部高度。"],
  ["lateral-raise", "Lateral raises", "肘部略弯，将哑铃向两侧抬至肩部高度，再缓慢放下。"],
  ["pushdown", "Tricep rope pushdown", "肘部靠近身体两侧，将绳索下压至大腿旁，再让前臂缓慢抬起。"],
  ["dead-hang", "Dead hang", "掌心朝外握住单杠，双臂伸直，双脚离地，保持身体静止。"],
  ["flexed-hang", "Flexed-arm hang", "借助踏台让下巴高过单杠，保持身体不晃动，然后有控制地下降。"],
  ["assisted", "Assisted pull-up machine", "设置辅助重量，利用器械支撑垫将身体拉起至下巴过杠，再用三秒下降。"],
  ["band-assisted", "Band-assisted pull-up", "将弹力带牢固地套在单杠上，用带子托住一侧膝盖。将身体拉起至下巴过杠，再有控制地下降。"],
  ["lat-pulldown", "Lat pulldown", "坐好，将大腿放在压垫下。把横杆下拉至上胸前，再缓慢放回。"],
  ["row", "Dumbbell row", "用一只手撑住训练凳，另一只手将哑铃拉向髋部。保持躯干不扭转，再放下哑铃。"],
  ["scapular", "Scapular pulls", "双臂伸直悬垂，肩胛骨向下、向后收紧，将身体略微抬起。"],
  ["box", "Box jumps", "双脚起跳，双脚完整踩在箱面上轻稳落地，再一步一步下箱。"],
  ["squat", "Back squat", "杠铃置于上背部，屈髋屈膝下蹲，再站直。"],
  ["goblet-squat", "Goblet squat", "双手将一只哑铃竖握在胸前，屈髋屈膝下蹲，再站直。"],
  ["rdl", "Romanian deadlift", "膝盖微屈，臀部向后推，让杠铃贴近双腿下放，再站直。"],
  ["split-squat", "Bulgarian split squat", "后脚脚背搭在训练凳上，弯曲前腿下蹲，再用前脚发力站起。"],
  ["leg-curl", "Leg curl machine", "让膝盖对齐器械转轴，屈膝将脚跟拉近身体，再缓慢伸直双腿。"],
  ["calf-raise", "Calf raises", "以前脚掌发力抬起脚跟，稍作停顿，再有控制地放下。"],
  ["negatives", "Negatives", "借助踏台或轻跳，让下巴高过单杠。保持身体不晃，用三到六秒缓慢下降。"],
  ["strict", "Strict pull-ups", "从双臂伸直开始，将下巴拉过单杠，然后下降至双臂伸直，全程不要蹬腿借力。"]
];

const byName = new Map(instructions.map(([, name, chinese]) => [name.toLowerCase(), chinese]));
const byId = new Map(instructions.map(([id, , chinese]) => [id, chinese]));
const cues = new Map([
  ["Lead with elbows, stop at shoulder height, no shrugging.", "用肘部带动动作，抬到肩部高度即可，不要耸肩。"],
  ["Overhand grip, straight arms.", "正握单杠，双臂伸直。"],
  ["Chin over the bar, lower in 2–3 s.", "下巴高过单杠，用 2–3 秒下降。"],
  ["Lower in 3 s. Band or lat pulldown if the machine is unavailable.", "用 3 秒下降。如果没有辅助器械，可改用弹力带辅助引体向上或高位下拉。"],
  ["Straight arms, pull shoulders down and back.", "保持双臂伸直，肩胛骨向下、向后收紧。"],
  ["Step down and land softly.", "轻稳落地，再走下跳箱。"],
  ["Jump to chin over the bar, then lower in 3–6 s.", "跳起至下巴高过单杠，再用 3–6 秒下降。"],
  ["Dead hang → chin over the bar → straight arms. No kicking.", "从直臂悬垂开始，将下巴拉过单杠，再下降至双臂伸直。不要蹬腿借力。"],
  ["Step onto the side rails while the belt changes speed.", "跑带变速时，双脚站到跑步机两侧的踏板上。"]
]);

export function translatedInstruction(instruction, id, name) {
  const normalizedName = name?.trim().toLowerCase();
  const chinese = normalizedName ? byName.get(normalizedName) : byId.get(id);
  return t(instruction, chinese ?? instruction);
}

export function translatedCue(cue) {
  return t(cue, cues.get(cue) ?? cue);
}
