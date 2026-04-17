import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports, e as useComposedRefs, g as cn, I as buttonVariants, l as useAuth, y as useGetCallerUserProfile, U as UserRole, G as GraduationCap, J as useListInstructorCourses, K as useGetMyPayments, M as useDeleteCourse, b as Button, d as BookOpen, B as Badge, N as useApplyForInstructor, n as useListCourseLessons, O as useDeleteLesson, P as useCreateCourse, Q as useUpdateCourse, v as ue, T as useCreateLesson, V as useUpdateLesson } from "./index-DA8Us54r.js";
import { b as composeEventHandlers, d as createSlottable, c as createContextScope } from "./index-BrYz0jzd.js";
import { R as Root, W as WarningProvider, C as Content, e as Title, f as Description, g as Close, h as createDialogScope, i as Portal, O as Overlay, j as Trigger, P as Pen, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, T as Textarea, d as DialogFooter } from "./textarea-ZFIxAz-F.js";
import { C as Card, b as CardContent } from "./card-DvVgyKBZ.js";
import { I as Input } from "./index-C0TCyx6B.js";
import { L as Label } from "./label-DsO2AfnJ.js";
import { S as Separator } from "./separator-B2F-9gA_.js";
import { S as Skeleton } from "./skeleton-DxNfwHwl.js";
import { D as DollarSign, T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell, S as Switch } from "./table-C5BZyIvp.js";
import { T as TrendingUp } from "./trending-up-CnCgpUgw.js";
import { C as ChevronLeft } from "./chevron-left-BZnNpfeo.js";
import { C as Clock } from "./clock-BcElxTW-.js";
import "./Combination-DvIqEtDy.js";
import "./index-DwVHJArW.js";
import "./index-BrzG2SYm.js";
import "./index-BfUn4EZZ.js";
import "./index-CVbZ8_mw.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
var ROOT_NAME = "AlertDialog";
var [createAlertDialogContext] = createContextScope(ROOT_NAME, [
  createDialogScope
]);
var useDialogScope = createDialogScope();
var AlertDialog$1 = (props) => {
  const { __scopeAlertDialog, ...alertDialogProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { ...dialogScope, ...alertDialogProps, modal: true });
};
AlertDialog$1.displayName = ROOT_NAME;
var TRIGGER_NAME = "AlertDialogTrigger";
var AlertDialogTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...triggerProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger, { ...dialogScope, ...triggerProps, ref: forwardedRef });
  }
);
AlertDialogTrigger.displayName = TRIGGER_NAME;
var PORTAL_NAME = "AlertDialogPortal";
var AlertDialogPortal$1 = (props) => {
  const { __scopeAlertDialog, ...portalProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { ...dialogScope, ...portalProps });
};
AlertDialogPortal$1.displayName = PORTAL_NAME;
var OVERLAY_NAME = "AlertDialogOverlay";
var AlertDialogOverlay$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...overlayProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Overlay, { ...dialogScope, ...overlayProps, ref: forwardedRef });
  }
);
AlertDialogOverlay$1.displayName = OVERLAY_NAME;
var CONTENT_NAME = "AlertDialogContent";
var [AlertDialogContentProvider, useAlertDialogContentContext] = createAlertDialogContext(CONTENT_NAME);
var Slottable = createSlottable("AlertDialogContent");
var AlertDialogContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, children, ...contentProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, contentRef);
    const cancelRef = reactExports.useRef(null);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      WarningProvider,
      {
        contentName: CONTENT_NAME,
        titleName: TITLE_NAME,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogContentProvider, { scope: __scopeAlertDialog, cancelRef, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Content,
          {
            role: "alertdialog",
            ...dialogScope,
            ...contentProps,
            ref: composedRefs,
            onOpenAutoFocus: composeEventHandlers(contentProps.onOpenAutoFocus, (event) => {
              var _a;
              event.preventDefault();
              (_a = cancelRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
            }),
            onPointerDownOutside: (event) => event.preventDefault(),
            onInteractOutside: (event) => event.preventDefault(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Slottable, { children }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DescriptionWarning, { contentRef })
            ]
          }
        ) })
      }
    );
  }
);
AlertDialogContent$1.displayName = CONTENT_NAME;
var TITLE_NAME = "AlertDialogTitle";
var AlertDialogTitle$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...titleProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Title, { ...dialogScope, ...titleProps, ref: forwardedRef });
  }
);
AlertDialogTitle$1.displayName = TITLE_NAME;
var DESCRIPTION_NAME = "AlertDialogDescription";
var AlertDialogDescription$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeAlertDialog, ...descriptionProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Description, { ...dialogScope, ...descriptionProps, ref: forwardedRef });
});
AlertDialogDescription$1.displayName = DESCRIPTION_NAME;
var ACTION_NAME = "AlertDialogAction";
var AlertDialogAction$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...actionProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...actionProps, ref: forwardedRef });
  }
);
AlertDialogAction$1.displayName = ACTION_NAME;
var CANCEL_NAME = "AlertDialogCancel";
var AlertDialogCancel$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...cancelProps } = props;
    const { cancelRef } = useAlertDialogContentContext(CANCEL_NAME, __scopeAlertDialog);
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const ref = useComposedRefs(forwardedRef, cancelRef);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...cancelProps, ref });
  }
);
AlertDialogCancel$1.displayName = CANCEL_NAME;
var DescriptionWarning = ({ contentRef }) => {
  const MESSAGE = `\`${CONTENT_NAME}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${CONTENT_NAME}\` by passing a \`${DESCRIPTION_NAME}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${CONTENT_NAME}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  reactExports.useEffect(() => {
    var _a;
    const hasDescription = document.getElementById(
      (_a = contentRef.current) == null ? void 0 : _a.getAttribute("aria-describedby")
    );
    if (!hasDescription) console.warn(MESSAGE);
  }, [MESSAGE, contentRef]);
  return null;
};
var Root2 = AlertDialog$1;
var Portal2 = AlertDialogPortal$1;
var Overlay2 = AlertDialogOverlay$1;
var Content2 = AlertDialogContent$1;
var Action = AlertDialogAction$1;
var Cancel = AlertDialogCancel$1;
var Title2 = AlertDialogTitle$1;
var Description2 = AlertDialogDescription$1;
function AlertDialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay2,
    {
      "data-slot": "alert-dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function AlertDialogContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content2,
      {
        "data-slot": "alert-dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props
      }
    )
  ] });
}
function AlertDialogHeader({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function AlertDialogFooter({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function AlertDialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title2,
    {
      "data-slot": "alert-dialog-title",
      className: cn("text-lg font-semibold", className),
      ...props
    }
  );
}
function AlertDialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description2,
    {
      "data-slot": "alert-dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
function AlertDialogAction({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Action,
    {
      className: cn(buttonVariants(), className),
      ...props
    }
  );
}
function AlertDialogCancel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Cancel,
    {
      className: cn(buttonVariants({ variant: "outline" }), className),
      ...props
    }
  );
}
function formatCents(cents) {
  if (cents === BigInt(0)) return "Free";
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
const CATEGORIES = [
  "Technology",
  "Business",
  "Design",
  "Science",
  "Language",
  "Music",
  "Health",
  "Arts",
  "Mathematics",
  "Other"
];
const defaultCourseForm = {
  title: "",
  description: "",
  category: "Technology",
  coverImage: "",
  priceInCents: "0",
  isPublished: false
};
function CourseFormDialog({
  open,
  onClose,
  editCourse
}) {
  const createCourse = useCreateCourse();
  const updateCourse = useUpdateCourse();
  const isEdit = !!editCourse;
  const [form, setForm] = reactExports.useState(
    () => editCourse ? {
      title: editCourse.title,
      description: editCourse.description,
      category: editCourse.category,
      coverImage: editCourse.coverImage,
      priceInCents: String(editCourse.priceInCents),
      isPublished: editCourse.isPublished
    } : defaultCourseForm
  );
  const handleOpenChange = (o) => {
    if (o) {
      setForm(
        editCourse ? {
          title: editCourse.title,
          description: editCourse.description,
          category: editCourse.category,
          coverImage: editCourse.coverImage,
          priceInCents: String(editCourse.priceInCents),
          isPublished: editCourse.isPublished
        } : defaultCourseForm
      );
    } else {
      onClose();
    }
  };
  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const handleSubmit = async () => {
    if (!form.title.trim()) {
      ue.error("Title is required");
      return;
    }
    const priceInt = BigInt(
      Math.max(0, Math.round(Number.parseFloat(form.priceInCents) * 100) / 100)
    );
    try {
      if (isEdit && editCourse) {
        const input = {
          id: editCourse.id,
          title: form.title.trim(),
          description: form.description.trim(),
          category: form.category,
          coverImage: form.coverImage.trim(),
          priceInCents: priceInt,
          isPublished: form.isPublished
        };
        await updateCourse.mutateAsync(input);
        ue.success("Course updated");
      } else {
        const input = {
          title: form.title.trim(),
          description: form.description.trim(),
          category: form.category,
          coverImage: form.coverImage.trim(),
          priceInCents: priceInt
        };
        await createCourse.mutateAsync(input);
        ue.success("Course created");
      }
      onClose();
    } catch {
      ue.error(
        isEdit ? "Failed to update course" : "Failed to create course"
      );
    }
  };
  const isPending = createCourse.isPending || updateCourse.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "course_form.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: isEdit ? "Edit Course" : "Create New Course" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cf-title", children: "Title *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "cf-title",
            value: form.title,
            onChange: (e) => set("title", e.target.value),
            placeholder: "e.g. Introduction to Machine Learning",
            "data-ocid": "course_form.title.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cf-desc", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "cf-desc",
            value: form.description,
            onChange: (e) => set("description", e.target.value),
            placeholder: "What will students learn?",
            rows: 3,
            "data-ocid": "course_form.description.textarea"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cf-cat", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "cf-cat",
              value: form.category,
              onChange: (e) => set("category", e.target.value),
              className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring",
              "data-ocid": "course_form.category.select",
              children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cf-price", children: "Price (USD)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cf-price",
              type: "number",
              min: "0",
              step: "0.01",
              value: form.priceInCents === "0" ? "" : (Number(form.priceInCents) / 100).toFixed(2),
              onChange: (e) => {
                const val = e.target.value;
                set(
                  "priceInCents",
                  val === "" ? "0" : String(Math.round(Number.parseFloat(val) * 100))
                );
              },
              placeholder: "0 = free",
              "data-ocid": "course_form.price.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cf-img", children: "Cover Image URL" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "cf-img",
            value: form.coverImage,
            onChange: (e) => set("coverImage", e.target.value),
            placeholder: "https://example.com/cover.jpg",
            "data-ocid": "course_form.cover_image.input"
          }
        )
      ] }),
      isEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-md border border-border p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            id: "cf-publish",
            checked: form.isPublished,
            onCheckedChange: (v) => set("isPublished", v),
            "data-ocid": "course_form.publish.toggle"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cf-publish", className: "cursor-pointer", children: form.isPublished ? "Published — visible to students" : "Draft — hidden from students" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          onClick: onClose,
          "data-ocid": "course_form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleSubmit,
          disabled: isPending,
          "data-ocid": "course_form.submit_button",
          children: isPending ? "Saving…" : isEdit ? "Save Changes" : "Create Course"
        }
      )
    ] })
  ] }) });
}
const defaultLessonForm = {
  title: "",
  videoUrl: "",
  notes: "",
  order: "1"
};
function LessonFormDialog({
  open,
  onClose,
  courseId,
  editLesson
}) {
  const createLesson = useCreateLesson();
  const updateLesson = useUpdateLesson();
  const isEdit = !!editLesson;
  const [form, setForm] = reactExports.useState(
    () => editLesson ? {
      title: editLesson.title,
      videoUrl: editLesson.videoUrl,
      notes: editLesson.notes,
      order: String(editLesson.order)
    } : defaultLessonForm
  );
  const handleOpenChange = (o) => {
    if (o) {
      setForm(
        editLesson ? {
          title: editLesson.title,
          videoUrl: editLesson.videoUrl,
          notes: editLesson.notes,
          order: String(editLesson.order)
        } : defaultLessonForm
      );
    } else {
      onClose();
    }
  };
  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const handleSubmit = async () => {
    if (!form.title.trim()) {
      ue.error("Lesson title is required");
      return;
    }
    const orderNum = BigInt(Math.max(1, Number.parseInt(form.order) || 1));
    try {
      if (isEdit && editLesson) {
        const input = {
          id: editLesson.id,
          courseId,
          title: form.title.trim(),
          videoUrl: form.videoUrl.trim(),
          notes: form.notes.trim(),
          order: orderNum
        };
        await updateLesson.mutateAsync(input);
        ue.success("Lesson updated");
      } else {
        const input = {
          courseId,
          title: form.title.trim(),
          videoUrl: form.videoUrl.trim(),
          notes: form.notes.trim(),
          order: orderNum
        };
        await createLesson.mutateAsync(input);
        ue.success("Lesson added");
      }
      onClose();
    } catch {
      ue.error(isEdit ? "Failed to update lesson" : "Failed to add lesson");
    }
  };
  const isPending = createLesson.isPending || updateLesson.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "lesson_form.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: isEdit ? "Edit Lesson" : "Add Lesson" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lf-title", children: "Title *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "lf-title",
            value: form.title,
            onChange: (e) => set("title", e.target.value),
            placeholder: "e.g. Introduction to Neural Networks",
            "data-ocid": "lesson_form.title.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lf-video", children: "Video URL (YouTube / Vimeo)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "lf-video",
            value: form.videoUrl,
            onChange: (e) => set("videoUrl", e.target.value),
            placeholder: "https://youtube.com/watch?v=...",
            "data-ocid": "lesson_form.video_url.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lf-order", children: "Order" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "lf-order",
            type: "number",
            min: "1",
            value: form.order,
            onChange: (e) => set("order", e.target.value),
            "data-ocid": "lesson_form.order.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lf-notes", children: "Notes / Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "lf-notes",
            value: form.notes,
            onChange: (e) => set("notes", e.target.value),
            placeholder: "Key concepts covered in this lesson…",
            rows: 3,
            "data-ocid": "lesson_form.notes.textarea"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          onClick: onClose,
          "data-ocid": "lesson_form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleSubmit,
          disabled: isPending,
          "data-ocid": "lesson_form.submit_button",
          children: isPending ? "Saving…" : isEdit ? "Save Changes" : "Add Lesson"
        }
      )
    ] })
  ] }) });
}
function LessonsPanel({ course, onBack }) {
  const { data: lessons = [], isLoading } = useListCourseLessons(course.id);
  const deleteLesson = useDeleteLesson();
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [editLesson, setEditLesson] = reactExports.useState(null);
  const [deleteLessonId, setDeleteLessonId] = reactExports.useState(null);
  const sorted = [...lessons].sort((a, b) => Number(a.order) - Number(b.order));
  const handleDelete = async () => {
    if (deleteLessonId === null) return;
    try {
      await deleteLesson.mutateAsync({
        lessonId: deleteLessonId,
        courseId: course.id
      });
      ue.success("Lesson deleted");
    } catch {
      ue.error("Failed to delete lesson");
    }
    setDeleteLessonId(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "lessons.panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: onBack,
          className: "gap-1",
          "data-ocid": "lessons.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
            " Back"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground truncate", children: course.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage lessons" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setAddOpen(true),
          className: "gap-1.5",
          "data-ocid": "lessons.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            " Add Lesson"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 p-6", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, i)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-3 py-14 text-center",
        "data-ocid": "lessons.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-10 w-10 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "No lessons yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Add your first lesson to get started." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: () => setAddOpen(true),
              "data-ocid": "lessons.empty_add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-1.5 h-4 w-4" }),
                " Add Lesson"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "w-14", children: "#" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "hidden sm:table-cell", children: "Video" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: sorted.map((lesson, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TableRow,
        {
          "data-ocid": `lessons.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground font-mono text-sm", children: String(lesson.order) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: lesson.title }),
              lesson.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1 mt-0.5", children: lesson.notes })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "hidden sm:table-cell", children: lesson.videoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: lesson.videoUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-xs text-primary underline underline-offset-2 truncate max-w-[180px] block",
                children: lesson.videoUrl
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "No video" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-8 w-8",
                  onClick: () => setEditLesson(lesson),
                  "data-ocid": `lessons.edit_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-8 w-8 text-destructive hover:text-destructive",
                  onClick: () => setDeleteLessonId(lesson.id),
                  "data-ocid": `lessons.delete_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                }
              )
            ] }) })
          ]
        },
        String(lesson.id)
      )) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      LessonFormDialog,
      {
        open: addOpen,
        onClose: () => setAddOpen(false),
        courseId: course.id,
        editLesson: null
      }
    ),
    editLesson && /* @__PURE__ */ jsxRuntimeExports.jsx(
      LessonFormDialog,
      {
        open: !!editLesson,
        onClose: () => setEditLesson(null),
        courseId: course.id,
        editLesson
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteLessonId !== null,
        onOpenChange: (o) => {
          if (!o) setDeleteLessonId(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "lesson_delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Lesson?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "lesson_delete.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "lesson_delete.confirm_button",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function CoursesSection() {
  const { data: courses = [], isLoading } = useListInstructorCourses();
  const { data: payments = [] } = useGetMyPayments();
  const deleteCourse = useDeleteCourse();
  const [createOpen, setCreateOpen] = reactExports.useState(false);
  const [editCourse, setEditCourse] = reactExports.useState(null);
  const [deleteCourseId, setDeleteCourseId] = reactExports.useState(null);
  const [manageCourse, setManageCourse] = reactExports.useState(null);
  const totalRevenue = payments.filter((p) => p.purchaseType.__kind__ === "course").reduce((sum, p) => sum + Number(p.amountInCents), 0);
  const handleDeleteCourse = async () => {
    if (deleteCourseId === null) return;
    try {
      await deleteCourse.mutateAsync(deleteCourseId);
      ue.success("Course deleted");
    } catch {
      ue.error("Failed to delete course");
    }
    setDeleteCourseId(null);
  };
  if (manageCourse) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      LessonsPanel,
      {
        course: manageCourse,
        onBack: () => setManageCourse(null)
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "instructor.courses_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-accent/30 bg-accent/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex items-center gap-4 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-accent/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-6 w-6 text-accent-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Total Earnings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-2xl font-display font-bold text-foreground",
            "data-ocid": "instructor.earnings_total",
            children: [
              "$",
              (totalRevenue / 100).toFixed(2)
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          payments.filter((p) => p.purchaseType.__kind__ === "course").length,
          " ",
          "paid enrollments"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "My Courses" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          courses.length,
          " course",
          courses.length !== 1 ? "s" : "",
          " created"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setCreateOpen(true),
          className: "gap-1.5",
          "data-ocid": "instructor.create_course_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            " New Course"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" }, i)) }) : courses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      CardContent,
      {
        className: "flex flex-col items-center gap-4 py-16 text-center",
        "data-ocid": "instructor.courses_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-12 w-12 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-lg", children: "No courses yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Create your first course and start teaching." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setCreateOpen(true),
              "data-ocid": "instructor.empty_create_course_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-1.5 h-4 w-4" }),
                " Create Course"
              ]
            }
          )
        ]
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Course" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "hidden md:table-cell", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right hidden sm:table-cell", children: "Price" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-center hidden sm:table-cell", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: courses.map((course, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TableRow,
        {
          "data-ocid": `instructor.course_item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              course.coverImage ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: course.coverImage,
                  alt: course.title,
                  className: "h-10 w-16 rounded object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-16 items-center justify-center rounded bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate max-w-[180px]", children: course.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate max-w-[180px]", children: course.description })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: course.category }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right hidden sm:table-cell font-mono text-sm", children: formatCents(course.priceInCents) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-center hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: course.isPublished ? "default" : "outline",
                className: "text-xs",
                children: course.isPublished ? "Published" : "Draft"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-1 text-xs",
                  onClick: () => setManageCourse(course),
                  "data-ocid": `instructor.manage_lessons_button.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-3 w-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Lessons" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-8 w-8",
                  onClick: () => setEditCourse(course),
                  "data-ocid": `instructor.edit_course_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-8 w-8 text-destructive hover:text-destructive",
                  onClick: () => setDeleteCourseId(course.id),
                  "data-ocid": `instructor.delete_course_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                }
              )
            ] }) })
          ]
        },
        String(course.id)
      )) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CourseFormDialog,
      {
        open: createOpen,
        onClose: () => setCreateOpen(false),
        editCourse: null
      }
    ),
    editCourse && /* @__PURE__ */ jsxRuntimeExports.jsx(
      CourseFormDialog,
      {
        open: !!editCourse,
        onClose: () => setEditCourse(null),
        editCourse
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteCourseId !== null,
        onOpenChange: (o) => {
          if (!o) setDeleteCourseId(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "course_delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Course?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "All lessons in this course will also be deleted. This cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "course_delete.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDeleteCourse,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "course_delete.confirm_button",
                children: "Delete Course"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function PendingBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg border border-accent/40 bg-accent/10 p-5 flex items-start gap-4",
      "data-ocid": "instructor.pending_banner",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-6 w-6 text-accent-foreground mt-0.5 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "Application Under Review" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Your instructor application has been submitted and is pending admin approval. You'll gain access to the instructor dashboard once approved." })
        ] })
      ]
    }
  );
}
function PermissionDenied() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-20 text-center",
      "data-ocid": "instructor.permission_denied",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-8 w-8 text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Access Restricted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm", children: "This page is only accessible to instructors and administrators." })
      ]
    }
  );
}
function InstructorSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-lg" })
  ] });
}
function Instructor() {
  const { isAuthenticated } = useAuth();
  const { data: profile, isLoading, isFetched } = useGetCallerUserProfile();
  const role = profile == null ? void 0 : profile.role;
  const isInstructor = role === UserRole.instructor || role === UserRole.admin;
  const isStudent = role === UserRole.student;
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-8 max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PermissionDenied, {}) });
  }
  if (!isFetched || isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-8 max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InstructorSkeleton, {}) });
  }
  if (!profile) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-8 max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PermissionDenied, {}) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "px-4 py-8 max-w-5xl mx-auto space-y-6",
      "data-ocid": "instructor.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Instructor Portal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage your courses and track earnings" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        isInstructor ? /* @__PURE__ */ jsxRuntimeExports.jsx(CoursesSection, {}) : isStudent ? (
          // Students can apply; we don't have a direct "pending" flag in profile
          // so we show apply section. After applying, the mutation updates the profile.
          // The backend will mark them pending; role stays student until approved.
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PendingApplicationOrApply, {}) })
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(PermissionDenied, {})
      ]
    }
  );
}
function PendingApplicationOrApply() {
  const applyForInstructor = useApplyForInstructor();
  const [applied, setApplied] = reactExports.useState(false);
  const handleApply = async () => {
    try {
      await applyForInstructor.mutateAsync();
      setApplied(true);
      ue.success("Application submitted! An admin will review it shortly.");
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (msg.toLowerCase().includes("already") || msg.toLowerCase().includes("pending")) {
        setApplied(true);
        ue.info("Your application is already under review.");
      } else {
        ue.error("Failed to submit application. Please try again.");
      }
    }
  };
  if (applied) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(PendingBanner, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-20 text-center",
      "data-ocid": "instructor.apply_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-10 w-10 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Become an Instructor" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md mb-8", children: "Share your knowledge with thousands of students. Apply to become an instructor and start creating courses on any subject." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "lg",
            onClick: handleApply,
            disabled: applyForInstructor.isPending,
            className: "gap-2",
            "data-ocid": "instructor.apply_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-5 w-5" }),
              applyForInstructor.isPending ? "Submitting…" : "Apply to Teach"
            ]
          }
        )
      ]
    }
  ) });
}
export {
  Instructor as default
};
