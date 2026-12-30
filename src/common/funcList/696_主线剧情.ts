import { IFuncOrigin, IFuncOperatorOrigin, IFuncOperator } from '@/interface/IFunc';
import { IMultiFindColorsOrigin } from '@/interface/IMultiColor';
import { Script } from '@/system/script';

// const normal = -1; //定义常量
const left = 0;
const center = 1;
const right = 2;

// 主线剧情：剧情界面公共扫描区域（问号、跳过、挑战按钮等共用）
const mainStoryRegion: [number, number, number, number, number, number, number] = [center, 1280, 720, 0, 131, 1279, 616];

// 主线剧情：全部动态取点内聚在 696 内，不写入公共 multiFindColors.ts
const mainStoryColors: IMultiFindColorsOrigin = {
	// 主线剧情：庭院中主线剧情入口（式神头上的三点），位置随式神不同，需在区域内动态找色
	'主线剧情_三点': {
		region: [center, 1280, 720, 795, 110, 946, 377],
		desc: [[
			1280, 720,
			[
				[center, 519, 282, 0xd7d1cc],
				[center, 532, 282, 0xd8d1cc],
				[center, 545, 282, 0xdccfd0],
				[center, 526, 256, 0xffffff],
				[center, 536, 307, 0xffffff],
			]
		]]
	},

	// 主线剧情：进入主线后的三点按钮，desc 多组之间为 OR 关系（findMultiColor 依次尝试，任一组命中即返回）
	'主线剧情_剧情内三点': {
		region: mainStoryRegion,
		desc: [
			[
				1280, 720,
				[
					[center, 519, 282, 0xd7d1cc],
					[center, 532, 282, 0xd8d1cc],
					[center, 545, 282, 0xdccfd0],
					[center, 526, 256, 0xffffff],
					[center, 536, 307, 0xffffff],
				]
			],
			[
				1280, 720,
				[
					[right, 744, 231, 0xded3cb],
					[right, 757, 231, 0xded5d1],
					[right, 770, 232, 0xe3d5d7],
					[right, 777, 215, 0xffffff],
					[right, 737, 248, 0xffffff],
				]
			]
		]
	},

	// 主线剧情：剧情界面中的问号按钮，使用公共扫描区域动态找色
	'主线剧情_问号': {
		region: mainStoryRegion,
		desc: [[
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
		]]
	},

	// 主线剧情：点击问号后出现对话，识别到「跳过」按钮直接点击，使用公共扫描区域动态找色
	'主线剧情_跳过': {
		region: mainStoryRegion,
		desc: [[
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
		]]
	},

	// 主线剧情：挑战按钮，使用公共扫描区域动态找色
	'主线剧情_挑战': {
		region: mainStoryRegion,
		desc: [[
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
		]]
	},

	// 主线剧情：弹幕发送页面，识别到后点击右上角给定区域
	'主线剧情_弹幕': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [[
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
		]]
	},

	// 主线剧情：式神介绍页面，识别到后点击给定区域
	'主线剧情_式神介绍': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [[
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
		]]
	},

	// 主线剧情：点击右上角跳过出现的弹窗，识别到后点击给定区域
	'主线剧情_跳过弹窗': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [[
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
		]]
	},

	// 主线剧情：大眼睛按钮，动态找色
	'主线剧情_大眼睛': {
		region: [center, 1280, 720, 0, 0, 1280, 720],
		desc: [[
			1280, 720,
			[
				[right, 641, 186, 0xfbfbfb],
				[center, 578, 180, 0xe8ca1b],
				[right, 641, 242, 0xe6c701],
				[right, 701, 179, 0xe9cb19],
				[right, 645, 164, 0xf4f4f5],
				[center, 637, 207, 0xf2f4f7],
			]
		]]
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
		for (const desc of cfg.desc) {
			result[key].desc.push(thisScript.helperBridge.helper.GetFindColorArray(desc[0], desc[1], desc[2]));
		}
		const sr = thisScript.helperBridge.getHelper(cfg.region[1], cfg.region[2]).GetPoint(cfg.region[3], cfg.region[4], cfg.region[0]);
		const er = thisScript.helperBridge.getHelper(cfg.region[1], cfg.region[2]).GetPoint(cfg.region[5], cfg.region[6], cfg.region[0]);
		result[key].region = [sr.x, sr.y, er.x, er.y];
		if (cfg.similar) {
			result[key].similar = cfg.similar;
		}
	}
	return result;
};

// 入口门控状态：仅识别到庭院入口并点击进入后才触发其余剧情内取点
const mainStoryIdleThreshold = 10;
let mainStoryEntered = false;
let mainStoryIdleCount = 0;
let mainStoryMoved = false;

// 主线剧情：连续未识别时左右点击屏幕让角色移动，把屏幕外/被遮挡的目标显示出来（点击框待提供后校准）
const mainStoryMoveLeft = [left, 1280, 720, -1, -1, -1, -1, 1000]; // TODO 左移点击框
const mainStoryMoveRight = [right, 1280, 720, -1, -1, -1, -1, 1000]; // TODO 右移点击框
// 主线剧情：移动后仍未识别时点击左上角退出，回到庭院重新进入主线（点击框待提供后校准）
const mainStoryExit = [left, 1280, 720, -1, -1, -1, -1, 1000]; // TODO 左上角退出点击框

// 命中任意取点后复位连续未识别计数与移动标记
const resetMainStoryIdle = () => {
	mainStoryIdleCount = 0;
	mainStoryMoved = false;
};

export class Func696 implements IFuncOrigin {
	id = 696;
	name = '主线剧情';
	desc = '自动推进主线剧情：识别剧情界面后点击对话/继续/跳过，遇到战斗时按方案后续功能处理';
	operator: IFuncOperatorOrigin[] = [];
	operatorFunc(thisScript: Script, _thisOperator: IFuncOperator[]): boolean {
		// 首次运行时将本功能专用取点做分辨率转换后注入，复用框架 findMultiColor 的查找/绘制逻辑
		if (!thisScript.multiFindColors['主线剧情_三点']) {
			Object.assign(thisScript.multiFindColors, initMainStoryColors(thisScript));
		}
		// 未进入主线剧情前只识别庭院入口三点，识别到并点击进入后才允许后续取点
		if (!mainStoryEntered) {
			// 0 庭院入口三点
			const point = thisScript.findMultiColor('主线剧情_三点');
			if (point) {
				thisScript.regionClick([[point.x, point.y, point.x + 3, point.y + 3, 1000]]);
				mainStoryEntered = true;
				resetMainStoryIdle();
				console.log(`主线剧情: 找到入口三点，坐标(${point.x}, ${point.y})`);
				return true;
			}
			return false;
		}
		// 已进入主线剧情：以下各取点相互独立、无先后顺序，识别到哪个就点哪个
		// 1 剧情内三点
		let point = thisScript.findMultiColor('主线剧情_剧情内三点');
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
		// 8 大眼睛
		point = thisScript.findMultiColor('主线剧情_大眼睛');
		if (point) {
			resetMainStoryIdle();
			thisScript.regionClick([[point.x - 30, point.y - 30, point.x + 30, point.y + 30, 1000]]);
			console.log(`主线剧情: 找到大眼睛，坐标(${point.x}, ${point.y})`);
			return true;
		}
		// 连续多次未命中任何剧情内取点：先左右点击屏幕移动角色找目标，移动后仍未识别则左上角退出重进
		mainStoryIdleCount++;
		if (mainStoryIdleCount >= mainStoryIdleThreshold) {
			mainStoryIdleCount = 0;
			if (!mainStoryMoved) {
				mainStoryMoved = true;
				if (mainStoryMoveLeft[3] >= 0 && mainStoryMoveRight[3] >= 0) {
					thisScript.regionClick([mainStoryMoveLeft, mainStoryMoveRight]);
					console.log('主线剧情: 连续未识别，左右点击屏幕移动角色');
				} else {
					console.log('主线剧情: 连续未识别，左右移动点击框未配置');
				}
			} else {
				resetMainStoryIdle();
				mainStoryEntered = false;
				if (mainStoryExit[3] >= 0) {
					thisScript.regionClick([mainStoryExit]);
					console.log('主线剧情: 移动后仍未识别，点击左上角退出重新进入');
				} else {
					console.log('主线剧情: 移动后仍未识别，左上角退出点击框未配置');
				}
			}
		}
		return false;
	}
}

export default new Func696();
