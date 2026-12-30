import { IFuncOrigin, IFuncOperatorOrigin, IFuncOperator } from '@/interface/IFunc';
import { Script } from '@/system/script';

// const normal = -1; //定义常量
const left = 0;
const center = 1;
const right = 2;

// 主线剧情：剧情界面公共扫描区域（问号、跳过、挑战按钮等共用）
const mainStoryRegion: [number, number, number, number, number, number, number] = [center, 1280, 720, 0, 131, 1279, 616];

// 主线剧情：取点定义（desc 为单组 [宽, 高, 点集]，与其它功能文件格式一致，便于 VS Code 插件识别并显示截图预览）
type MainStoryColor = {
	region: [number, number, number, number, number, number, number];
	similar?: number;
	desc: [number, number, [number, number, number, number][]];
};

// 主线剧情：全部动态取点内聚在 696 内，不写入公共 multiFindColors.ts
const mainStoryColors: { [key: string]: MainStoryColor } = {
	// 主线剧情：场景判定，命中说明当前在主线场景内；战斗页等其它场景不触发后续取点与左右移动/退出
	'主线剧情_场景': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [
			1280, 720,
			[
				[left, 20, 42, 0x211a0f],
				[left, 63, 41, 0x2e2216],
				[left, 115, 19, 0x292010],
				[left, 112, 59, 0x3b2e14],
				[left, 42, 32, 0xd6c4a1],
				[left, 38, 51, 0xd6c4a1],
				[left, 105, 40, 0x88855b],
				[left, 115, 40, 0x7a714f],
				[left, 124, 40, 0x978b5f],
			]
		]
	},

	// 主线剧情：庭院中主线剧情入口（式神头上的三点），位置随式神不同，需在区域内动态找色
	'主线剧情_三点': {
		region: [center, 1280, 720, 795, 110, 946, 377],
		desc: [
			1280, 720,
			[
				[right, 862, 243, 0xdbced3],
				[right, 875, 243, 0xdcd2d5],
				[right, 888, 243, 0xdbcdd6],
				[right, 868, 216, 0xeee9e0],
				[right, 884, 267, 0xe7e5db],
			]
		]
	},

	// 主线剧情：进入主线后的三点按钮（第一组取点）
	'主线剧情_剧情内三点': {
		region: mainStoryRegion,
		desc: [
			1280, 720,
			[
				[center, 519, 282, 0xd7d1cc],
				[center, 532, 282, 0xd8d1cc],
				[center, 545, 282, 0xdccfd0],
				[center, 526, 256, 0xffffff],
				[center, 536, 307, 0xffffff],
			]
		]
	},

	// 主线剧情：进入主线后的三点按钮（第二组取点，与第一组为 OR 关系）
	'主线剧情_剧情内三点_2': {
		region: mainStoryRegion,
		desc: [
			1280, 720,
			[
				[right, 744, 231, 0xded3cb],
				[right, 757, 231, 0xded5d1],
				[right, 770, 232, 0xe3d5d7],
				[right, 777, 215, 0xffffff],
				[right, 737, 248, 0xffffff],
			]
		]
	},

	// 主线剧情：剧情界面中的问号按钮，使用公共扫描区域动态找色
	'主线剧情_问号': {
		region: mainStoryRegion,
		desc: [
			1280, 720,
			[
				[left, 228, 418, 0xdcd1cb],
				[left, 235, 413, 0xd8cccc],
				[left, 240, 418, 0xdfd0cf],
				[left, 235, 426, 0xdfd1cf],
				[left, 234, 438, 0xe2d3cf],
				[left, 252, 407, 0xffffff],
				[left, 214, 442, 0xffffff],
			]
		]
	},

	// 主线剧情：点击问号后出现对话，识别到「跳过」按钮直接点击，使用公共扫描区域动态找色
	'主线剧情_跳过': {
		region: mainStoryRegion,
		desc: [
			1280, 720,
			[
				[right, 849, 565, 0xe3d7c2],
				[right, 853, 568, 0xe8dcc7],
				[right, 848, 578, 0xe0d4bf],
				[right, 861, 576, 0xe3d7c3],
				[right, 875, 570, 0xe9ddc9],
				[right, 875, 577, 0xdcd0bc],
				[right, 886, 567, 0xeadeca],
				[right, 888, 580, 0xf4e8d3],
			]
		]
	},

	// 主线剧情：挑战按钮，使用公共扫描区域动态找色
	'主线剧情_挑战': {
		region: mainStoryRegion,
		desc: [
			1280, 720,
			[
				[right, 867, 297, 0x442618],
				[right, 867, 364, 0x2a160b],
				[right, 835, 335, 0x2d180b],
				[right, 902, 332, 0x371e10],
				[right, 838, 308, 0xd19d43],
				[right, 855, 330, 0x3a4375],
				[right, 865, 338, 0x8d8db9],
				[right, 878, 347, 0x2e3362],
				[right, 882, 313, 0xe5c65f],
				[right, 848, 346, 0xd2cbf2],
			]
		]
	},

	// 主线剧情：庭院里弹出的阴阳师获取页面，识别到后点击右上角给定区域（不在主线场景内，需放在场景门控之前）
	'主线剧情_阴阳师获取': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [
			1280, 720,
			[
				[center, 357, 59, 0xe5eded],
				[center, 346, 93, 0xd1cae0],
				[center, 378, 83, 0xd8d5e3],
				[center, 379, 109, 0xb5abc8],
				[center, 340, 158, 0xdedee8],
				[center, 368, 182, 0xcdc5dd],
				[right, 1169, 79, 0x782d50],
				[right, 1169, 109, 0x892b59],
				[right, 1168, 95, 0xe8d4cf],
			]
		]
	},

	// 主线剧情：庭院里面的跳过按钮，识别到后点击给定区域（不在主线场景内，需放在场景门控之前）
	'主线剧情_庭院跳过': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [
			1280, 720,
			[
				[right, 840, 575, 0x34384d],
				[right, 901, 572, 0x262a3e],
				[right, 869, 560, 0x23242b],
				[right, 876, 585, 0x232d53],
				[right, 854, 565, 0xe8dcc8],
				[right, 861, 575, 0xe1d5c0],
				[right, 875, 570, 0xe9ddc9],
				[right, 885, 576, 0xf1e5d0],
			]
		]
	},

	// 主线剧情：弹幕发送页面，识别到后点击右上角给定区域
	'主线剧情_弹幕': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [
			1280, 720,
			[
				[left, 81, 38, 0x190d0c],
				[center, 525, 23, 0x523b37],
				[right, 753, 20, 0x503734],
				[left, 70, 688, 0x000000],
				[right, 880, 681, 0xe3dcd4],
				[right, 980, 684, 0xe9b05e],
				[right, 1050, 683, 0xe9b05e],
			]
		]
	},

	// 主线剧情：式神介绍页面，识别到后点击给定区域
	'主线剧情_式神介绍': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [
			1280, 720,
			[
				[left, 39, 31, 0x3f392f],
				[left, 36, 50, 0x3e392f],
				[left, 103, 33, 0x403a30],
				[left, 128, 33, 0x3f3b30],
				[right, 767, 224, 0x121211],
				[right, 1141, 91, 0x252a1e],
				[right, 1256, 36, 0x1c2017],
				[left, 283, 115, 0xafa794],
			]
		]
	},

	// 主线剧情：点击右上角跳过出现的弹窗，识别到后点击给定区域
	'主线剧情_跳过弹窗': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [
			1280, 720,
			[
				[center, 365, 191, 0x915429],
				[right, 917, 191, 0x8b4d24],
				[center, 353, 522, 0x8b4d24],
				[right, 917, 524, 0x8b4d24],
				[center, 459, 457, 0xefd3ab],
				[center, 554, 459, 0xefd4ab],
				[right, 715, 460, 0xedd1ab],
				[right, 838, 462, 0xefd4ac],
			]
		]
	},

	// 主线剧情：大眼睛按钮，动态找色
	'主线剧情_大眼睛': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [
			1280, 720,
			[
				[right, 641, 186, 0xfbfbfb],
				[center, 578, 180, 0xe8ca1b],
				[right, 641, 242, 0xe6c701],
				[right, 701, 179, 0xe9cb19],
				[right, 645, 164, 0xf4f4f5],
				[center, 637, 207, 0xf2f4f7],
			]
		]
	},
};

// 与 script.ts 的 initMultiFindColors 保持一致的坐标转换，注入后直接复用 thisScript.findMultiColor
const initMainStoryColors = (thisScript: Script) => {
	const result: { [key: string]: { region: number[]; desc: any[]; similar?: number } } = {};
	for (const key in mainStoryColors) {
		const cfg = mainStoryColors[key];
		result[key] = {
			region: [0, 0, thisScript.device.width, thisScript.device.height],
			desc: []
		};
		result[key].desc.push(thisScript.helperBridge.helper.GetFindColorArray(cfg.desc[0], cfg.desc[1], cfg.desc[2]));
		const region = cfg.region;
		if (!region || region.length < 7 || region.slice(0, 7).some(v => typeof v !== 'number' || isNaN(v))) {
			console.error(`主线剧情取点区域异常，已回退全屏: ${key}, region=${JSON.stringify(region)}`);
			continue;
		}
		const sr = thisScript.helperBridge.getHelper(region[1], region[2]).GetPoint(region[3], region[4], region[0]);
		const er = thisScript.helperBridge.getHelper(region[1], region[2]).GetPoint(region[5], region[6], region[0]);
		if (!sr || !er) {
			console.error(`主线剧情取点区域转换失败，已回退全屏: ${key}, region=${JSON.stringify(region)}`);
			continue;
		}
		result[key].region = [sr.x, sr.y, er.x, er.y];
		if (cfg.similar) {
			result[key].similar = cfg.similar;
		}
	}
	return result;
};

// 连续未识别移动找回状态
const mainStoryIdleThreshold = 5;
const mainStoryMoveInterval = 3000;
const mainStoryMoveLeftTimes = 2;
const mainStoryMoveRightTimes = 4;
let mainStoryIdleCount = 0;
let mainStoryMoveStage = 0; // 0 未开始移动, 1 左移, 2 右移
let mainStoryMoveStep = 0;
let mainStoryNextActionTime = 0;

// 主线剧情：连续未识别时左右点击屏幕让角色移动，把屏幕外/被遮挡的目标显示出来
const mainStoryMoveLeft = [center, 1280, 720, 178, 260, 433, 492, 1000];
const mainStoryMoveRight = [center, 1280, 720, 950, 250, 1162, 507, 1000];
// 主线剧情：移动后仍未识别时点击左上角退出，回到庭院重新进入主线
const mainStoryExit = [center, 1280, 720, 16, 15, 65, 69, 1000];

// 命中任意取点后复位连续未识别计数与移动状态
const resetMainStoryIdle = () => {
	mainStoryIdleCount = 0;
	mainStoryMoveStage = 0;
	mainStoryMoveStep = 0;
	mainStoryNextActionTime = 0;
};

// 点击框需先按当前分辨率转换为 [x1, y1, x2, y2, 延时] 再传给 regionClick（与框架 regionClickTrans 一致）
let mainStoryMoveLeftTransed: number[] = [];
let mainStoryMoveRightTransed: number[] = [];
let mainStoryExitTransed: number[] = [];

const initMainStoryOpers = (thisScript: Script) => {
	mainStoryMoveLeftTransed = thisScript.helperBridge.regionClickTrans([[...mainStoryMoveLeft]])[0];
	mainStoryMoveRightTransed = thisScript.helperBridge.regionClickTrans([[...mainStoryMoveRight]])[0];
	mainStoryExitTransed = thisScript.helperBridge.regionClickTrans([[...mainStoryExit]])[0];
	// 暂停再启用会重建 multiFindColors，此时一并复位本功能的移动状态
	resetMainStoryIdle();
};

export class Func696 implements IFuncOrigin {
	id = 696;
	name = '主线剧情';
	desc = '自动推进主线剧情：识别剧情界面后点击对话/继续/跳过，遇到战斗时按方案后续功能处理';
	operator: IFuncOperatorOrigin[] = [];
	operatorFunc(thisScript: Script, _thisOperator: IFuncOperator[]): boolean {
		// 首次运行时将本功能专用取点与点击框做分辨率转换后注入，复用框架 findMultiColor 的查找/绘制逻辑
		if (!thisScript.multiFindColors['主线剧情_三点']) {
			Object.assign(thisScript.multiFindColors, initMainStoryColors(thisScript));
			initMainStoryOpers(thisScript);
		}
		// 全屏页面判定放在场景门控之前：这些页面左上角可能不显示主线场景 UI
		// 9 庭院阴阳师获取弹窗
		let point = thisScript.findMultiColor('主线剧情_阴阳师获取');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[1147, 73, 1197, 117, 1000]]);
			console.log(`主线剧情: 找到阴阳师获取页面，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 10 庭院跳过按钮
		point = thisScript.findMultiColor('主线剧情_庭院跳过');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[831, 558, 910, 587, 1000]]);
			console.log(`主线剧情: 找到庭院跳过按钮，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 5 弹幕发送页面
		point = thisScript.findMultiColor('主线剧情_弹幕');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[1183, 36, 1242, 78, 1000]]);
			console.log(`主线剧情: 找到弹幕发送页面，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 6 式神介绍页面
		point = thisScript.findMultiColor('主线剧情_式神介绍');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[545, 230, 1000, 500, 1000]]);
			console.log(`主线剧情: 找到式神介绍页面，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 7 跳过弹窗
		point = thisScript.findMultiColor('主线剧情_跳过弹窗');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[683, 439, 876, 484, 1000]]);
			console.log(`主线剧情: 找到跳过弹窗，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 0 庭院入口三点：位于庭院场景，此时还不满足主线场景判定，需放在场景门控之前
		point = thisScript.findMultiColor('主线剧情_三点');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[point.x, point.y, point.x + 3, point.y + 3, 1000]]);
			console.log(`主线剧情: 找到入口三点，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 场景门控：仅识别到主线场景时才进行后续取点与左右移动/退出，战斗页等其它场景不触发
		if (!thisScript.findMultiColor('主线剧情_场景')) {
			resetMainStoryIdle();
			return false;
		}
		// 以下各取点相互独立、无先后顺序，识别到哪个就点哪个
		// 1 剧情内三点（两组取点为 OR 关系）
		point = thisScript.findMultiColor('主线剧情_剧情内三点') || thisScript.findMultiColor('主线剧情_剧情内三点_2');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[point.x, point.y, point.x + 3, point.y + 3, 1000]]);
			console.log(`主线剧情: 找到剧情内三点，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 2 跳过按钮
		point = thisScript.findMultiColor('主线剧情_跳过');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[point.x, point.y, point.x + 45, point.y + 22, 1000]]);
			console.log(`主线剧情: 找到跳过按钮，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 3 问号
		point = thisScript.findMultiColor('主线剧情_问号');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[point.x, point.y, point.x + 3, point.y + 3, 1000]]);
			console.log(`主线剧情: 找到问号，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 4 挑战按钮
		point = thisScript.findMultiColor('主线剧情_挑战');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[point.x - 25, point.y - 10, point.x + 45, point.y + 75, 1000]]);
			console.log(`主线剧情: 找到挑战按钮，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 8 大眼睛
		point = thisScript.findMultiColor('主线剧情_大眼睛');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[point.x - 30, point.y - 30, point.x + 30, point.y + 30, 1000]]);
			console.log(`主线剧情: 找到大眼睛，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 连续5次未命中任何剧情内取点：左点2次(间隔3秒) → 等3秒 → 右点4次(间隔3秒) → 左上角退出重进
		// 3秒等待不阻塞主循环，期间每轮仍先执行上方识别，命中目标即立即点击并复位移动状态
		const now = new Date().getTime();
		if (mainStoryMoveStage === 0) {
			mainStoryIdleCount++;
			if (mainStoryIdleCount < mainStoryIdleThreshold) {
				return false;
			}
			mainStoryMoveStage = 1;
			mainStoryMoveStep = 1;
			mainStoryNextActionTime = now + mainStoryMoveInterval;
			thisScript.regionClick([mainStoryMoveLeftTransed]);
			console.log(`主线剧情: 连续${mainStoryIdleThreshold}次未识别，左移点击 1/${mainStoryMoveLeftTimes}`);
			return false;
		}
		if (now < mainStoryNextActionTime) {
			return false;
		}
		mainStoryNextActionTime = now + mainStoryMoveInterval;
		if (mainStoryMoveStage === 1) {
			if (mainStoryMoveStep < mainStoryMoveLeftTimes) {
				mainStoryMoveStep++;
				thisScript.regionClick([mainStoryMoveLeftTransed]);
				console.log(`主线剧情: 左移点击 ${mainStoryMoveStep}/${mainStoryMoveLeftTimes}`);
			} else {
				// 左移2次后等待3秒仍未命中，改为右移4次
				mainStoryMoveStage = 2;
				mainStoryMoveStep = 1;
				thisScript.regionClick([mainStoryMoveRightTransed]);
				console.log(`主线剧情: 左移后仍未识别，右移点击 1/${mainStoryMoveRightTimes}`);
			}
			return false;
		}
		if (mainStoryMoveStep < mainStoryMoveRightTimes) {
			mainStoryMoveStep++;
			thisScript.regionClick([mainStoryMoveRightTransed]);
			console.log(`主线剧情: 右移点击 ${mainStoryMoveStep}/${mainStoryMoveRightTimes}`);
		} else {
			// 右移4次后仍未命中，点击左上角退出并复位，回到庭院重新识别入口
			resetMainStoryIdle();
			thisScript.regionClick([mainStoryExitTransed]);
			console.log('主线剧情: 移动后仍未识别，点击左上角退出重新进入');
		}
		return false;
	}
}

export default new Func696();
