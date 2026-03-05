import {
	CompanionInputFieldCheckbox,
	CompanionInputFieldDropdown,
	CompanionInputFieldNumber,
	CompanionInputFieldTextInput,
} from '@companion-module/base'

const fadeDurationTooltip =
	'Set the desired duration of the transition in milliseconds. Be aware that the minimal temporal resolution is defined by the Fader Update Rate setting of the module.'

export const FadeDurationChoice = (
	isVisibleExpression?: string,
): [
	CompanionInputFieldCheckbox,
	CompanionInputFieldNumber,
	CompanionInputFieldTextInput,
	CompanionInputFieldDropdown,
	CompanionInputFieldDropdown,
] => [
	{
		type: 'checkbox',
		label: 'Use Variables for Fade Duration',
		id: 'fadeDuration_use_variables',
		default: false,
		tooltip: 'Enable to use variables',
		isVisibleExpression: isVisibleExpression,
	},
	{
		type: 'number',
		label: 'Fade Duration (ms)',
		id: 'fadeDuration',
		default: 0,
		min: 0,
		step: 10,
		max: 60000,
		tooltip: fadeDurationTooltip,
		isVisibleExpression: `!$(options:fadeDuration_use_variables) && (${isVisibleExpression ?? 'true'})`,
	},
	{
		type: 'textinput',
		id: 'fadeDuration_variables',
		label: 'Fade Duration (ms)',
		default: '',
		tooltip: fadeDurationTooltip,
		useVariables: true,
		isVisibleExpression: `$(options:fadeDuration_use_variables) && (${isVisibleExpression ?? 'true'})`,
	},
	{
		type: 'dropdown',
		label: 'Algorithm',
		id: 'fadeAlgorithm',
		default: 'linear',
		choices: [
			{ id: 'linear', label: 'Linear' },
			{ id: 'quadratic', label: 'Quadratic' },
			{ id: 'cubic', label: 'Cubic' },
			{ id: 'quartic', label: 'Quartic' },
			{ id: 'quintic', label: 'Quintic' },
			{ id: 'sinusoidal', label: 'Sinusoidal' },
			{ id: 'exponential', label: 'Exponential' },
			{ id: 'circular', label: 'Circular' },
			{ id: 'elastic', label: 'Elastic' },
			{ id: 'back', label: 'Back' },
			{ id: 'bounce', label: 'Bounce' },
		],
		isVisibleExpression: `($(options:fadeDuration_use_variables) || $(options:fadeDuration) > 0) && (${isVisibleExpression ?? 'true'})`,
		tooltip: 'Select the algorithm with which the fade is performed.',
	},
	{
		type: 'dropdown',
		label: 'Fade type',
		id: 'fadeType',
		default: 'ease-in-out',
		choices: [
			{ id: 'ease-in', label: 'Ease-In' },
			{ id: 'ease-out', label: 'Ease-Out' },
			{ id: 'ease-in-out', label: 'Ease-In-Out' },
		],
		isVisibleExpression: `($(options:fadeDuration_use_variables) || $(options:fadeDuration) > 0) && $(options:fadeAlgorithm) != 'linear' && (${isVisibleExpression ?? 'true'})`,
		tooltip: 'Select how to ease your algorithm. Easing avoids abrupt changes in value',
	},
]
